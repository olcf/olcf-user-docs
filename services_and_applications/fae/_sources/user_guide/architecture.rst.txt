Architecture and Guarantees
===========================

A few design decisions decide whether your metadata stays attached to your
files. Each is described here with what follows from it, and the section
`Guarantees`_ lists what FAE promises.

The concepts behind them: :doc:`concepts`. Details live on the pages linked
from each section.

How FAE Identifies a File
-------------------------

FAE stores metadata against a file's **path within the repository**, not
inside the file and not against its contents. When a path is first given
metadata, FAE assigns it an internal ID and records the pairing in the
repository's mapping (see :doc:`../api/configuration`).

What follows from that:

* A **copy** is a new, independent file. ``cp a.txt b.txt`` leaves the
  metadata with ``a.txt``; ``b.txt`` has none until you set it.
* Because ``find`` searches the stored metadata rather than the files, it
  still returns paths when the files themselves are not present, for example
  when only a dataset's ``.fae`` directory has been downloaded.

When Metadata Follows a File
----------------------------

Files are moved with ordinary tools such as ``mv`` or ``git mv``; there is
no special FAE move command. When the FAE background daemon is running on the
machine where the move happens, it carries the metadata to the new path:

* renames and moves within a repository;
* moves from one repository to another, including into and out of nested
  repositories;
* moving a directory, which carries the metadata of the directory and of
  everything inside it.

This is a **best-effort convenience, not a guarantee**. Because the daemon
reacts to filesystem events rather than wrapping a command, it works with
any tool that moves files, but it only sees moves that happen while it is
running on that machine. Each user runs their own daemon on each machine. See
:doc:`daemon` for why it works this way and how to run it on a cluster, and
:ref:`move-matching` for how a moved file is recognised.

If a file is moved somewhere FAE does not track, such as a directory outside
any repository, its metadata stays recorded at the old path. ``fae status``
reports such metadata as *orphaned* and, where it can, names a file with
identical content as a possible match (see :doc:`status`).

When you move a file onto an existing tracked file, the moved file's
metadata replaces the metadata at the destination.

If the file you move has **no** metadata, the destination keeps its own.
Metadata belongs to the path, and the path still exists, so nothing tells FAE
the contents are now different:

.. code-block:: console

   $ echo "run 1 results" > results.csv
   $ fae results.csv set 'run="run1"'
   $ fae results.csv set 'status="validated"'

   $ echo "run 2 results" > new_data.csv       # no metadata
   $ mv new_data.csv results.csv

   $ cat results.csv
   run 2 results
   $ fae results.csv get
   {
       "run": "run1",
       "status": "validated"
   }

``results.csv`` now holds run 2's data with run 1's metadata, and
``fae status`` reports nothing wrong, because the tracked path is present:

.. include:: ../api/snippets/mv/test_27_2.rst

When you replace a file this way, update its metadata yourself; ``fae
results.csv rm`` with no keys removes all of it.

Concurrency and Failures
------------------------

**Simultaneous changes are not lost.** ``set``, ``rm`` and ``ingest`` lock
the part of ``.fae`` that holds a file's metadata, apply their change to the
metadata as it is at that moment, and release the lock. If two people change
the same file's metadata at once, one command waits for the other, and both
changes land:

.. code-block:: console

   susan$ fae data.nw set 'reviewed_by="susan"'
   bob$   fae data.nw set 'priority=1'          # waits for Susan's, then applies

.. note::

   **Unverified example.** It needs two users, which could not be run here. One user running the
   two commands at once, three times, kept both keys every time.

**edit never overwrites a change made while you were editing.** If the
metadata changes while ``fae <path> edit`` has it open in your editor, nothing
is saved: you are asked what to do, or told what happened when there is no
terminal, and your version is kept in a file the message names.

**Nothing is half-applied.** Each file's metadata is written in full or not
at all. If a command fails, a file it had not reached is unchanged; a command
given several files may already have finished some of them. Running a ``set``
or ``rm`` again is safe, because it leaves the same result however many times
it runs. A ``set KEY+=VALUE`` run again appends again, so check before
repeating one.

**Searches report what they could not read.** If some stored metadata is
damaged, ``find`` still prints every match it could read, warns on stderr
that it skipped documents and suggests ``fae status``, and exits with code
``65``. The list of paths on stdout stays clean for use in scripts.

**Change metadata only through fae.** Use ``set``, ``rm`` and ``edit``
rather than editing files under ``.fae`` by hand. The merging above only
protects changes made through ``fae``.

All exit codes are listed in :doc:`../api/cli_reference`.

Guarantees
----------

.. list-table::
   :header-rows: 1
   :widths: 22 78

   * - Area
     - What FAE guarantees
   * - Copies
     - A copy never inherits metadata; only the original keeps it.
   * - Crash safety
     - A metadata file is never left half-written. If a ``fae`` process is
       killed while it holds a lock, the metadata stays complete and other
       users can continue.
   * - Concurrent use
     - Several users writing to the same file's metadata at the same time
       get no errors and no corrupted metadata, provided the filesystem's
       locks work across the machines they write from (see
       :ref:`locking-across-nodes`).
   * - Sharing
     - In a shared repository, everyone in the group can read and write all
       of the metadata, including file paths and content hashes. Users
       outside the group can never change it; whether they can read it
       depends on the sharing policy. FAE will not record metadata for a
       file that fewer people can read than can read the metadata. See
       :ref:`shared-metadata-visibility`.
   * - Search
     - ``find`` works from the stored metadata, with or without the files
       present.

Moving metadata with a file is not in this table: it is best effort, as
described above.

.. _shared-metadata-visibility:

Who Can See Shared Metadata
---------------------------

When a repository is shared with a group (``fae share set <group>``), FAE
takes the permissions from the repository's root directory. An administrator
chooses between two policies by how they prepare that directory, and a
repository created there with ``fae init`` adopts the policy by itself.

**Group-only** (root prepared as ``2770``): only the group can read the
metadata.

.. include:: ../api/snippets/set_get/test_43_1.rst

**Group-readable** (root prepared as ``2775``): the group can read and write
the metadata, and **every user on the system can read it**, including file
paths and content hashes.

.. include:: ../api/snippets/set_get/test_43_4.rst

In both cases, users outside the group cannot change the metadata.

**FAE refuses to publish what a file's permissions hide.** Recording metadata
for a file publishes its path, a hash of its contents, and its metadata to
everyone who can read the ``.fae`` directory. So FAE refuses, with exit code
``78``, to record metadata for a file that those people cannot read. The
message says who can read ``.fae``, shows the modes of the file and of
``.fae``, and gives the ways to fix it:

.. include:: ../api/snippets/set_get/test_43_2.rst

Once the file is readable by the same people, the same command succeeds:

.. include:: ../api/snippets/set_get/test_43_3.rst

In a group-readable repository the metadata is readable by everyone, so a
file that only the group can read is refused too, and the suggested fix is
``chmod a+r``:

.. include:: ../api/snippets/set_get/test_43_5.rst

The other fix, ``fae share set --private``, stops sharing the repository
altogether. A file can also simply be kept outside the repository. Files
created inside a shared repository belong to its group automatically, because
the directories are setgid.

See :doc:`sharing` for setting up and changing a sharing policy.

See Also
--------

* :doc:`concepts`: the ideas FAE is built on
* :doc:`daemon`: how moves are followed, and when they are not
* :doc:`sharing`: who can see shared metadata, and changing it
* :doc:`hpc`: locking across nodes on shared filesystems
