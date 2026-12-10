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

Files and directories are moved with ordinary tools such as ``mv`` or ``git
mv``; there is no special FAE move command.

FAE metadata moves with the file or directory when all of the following are
true:

* the FAE daemon is running on the machine where the move happens;
* the rename or move happens within an FAE repository tree; and
* both the source path and destination path are in FAE repository trees.

When these conditions are met, FAE carries metadata across renames and moves
within a repository, moves from one repository to another, including into and
out of nested repositories, and directory moves, including the metadata for
everything inside the directory.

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

**Simultaneous changes are not lost.** When ``set``, ``rm``, and ``ingest``
update a file’s metadata, FAE does two things: it makes sure only one command
updates that metadata at a time, and it applies each change to the most
up-to-date metadata before releasing it. As a result, if two people change the
same file’s metadata at once, one command waits for the other, and both changes
are preserved:

.. code-block:: console

   susan$ fae data.nw set 'reviewed_by="susan"'
   bob$   fae data.nw set 'priority=1'          # waits for Susan's, then applies

.. note::

   **Unverified example.** It needs two users, which could not be run here. One user running the
   two commands at once, three times, kept both keys every time.

**edit never overwrites a change made while you were editing.** When you run
``fae <path> edit``, FAE copies the file's metadata into a temporary file and
opens that copy in your editor. When you save and close the editor, FAE
checks whether the metadata was changed by someone else (or by another
``fae`` command) since it made the copy:

* **If nothing changed,** your edit is applied and the temporary file is
   removed.
* **If it did change,** your edit is *not* applied, so the other change is
   not lost. What happens next depends on whether you are at a terminal:

   - **At a terminal,** FAE asks whether to apply your changes anyway
     (overwriting the other change), reopen the editor on the current
     metadata, or cancel. If you reopen, your earlier version is saved to a
     file whose path FAE prints, so you can copy your changes across. If you
     cancel, nothing changes and FAE prints the path of the file holding
     your edit.
   - **Without a terminal,** such as in a script or batch job, FAE cannot ask.
     It stops with an error, changes nothing, and prints the path of the file
     holding your edit. Run the edit again, or add ``--force`` to apply your
     version regardless.

**Each write is atomic, but a batch of writes is not.** FAE replaces metadata
in a single step, so a metadata file is always either fully updated or left as
it was, and never half-written. A command given many files performs one such
write after another. If it is interrupted, or fails partway through, the files
it had already reached have the complete change, and the files it had not
reached are untouched. No file is ever partly changed.

To finish an interrupted batch, run the command again. Re-running ``set`` or
``rm`` is safe, because it leaves the same result however many times it runs.
A ``set KEY+=VALUE`` run again appends again, so check which files already
have the value before repeating one.

**A search tells you when it could not read everything.** If some stored
metadata is damaged, ``find`` does not stop. It:

* prints every match it was able to read, on standard output;
* prints a warning on standard error saying how many files it skipped, and
   suggesting ``fae status`` to see which ones;
* exits with code ``65``, instead of ``0``.

The exit code matters in scripts. Without it, a search that skipped the only
matching file would look exactly like a search that matched nothing, and a
script would carry on as if the answer were complete. Standard output
contains only paths, so the results can still be piped into other commands.
A script that does not care about skipped files can ignore the ``65``.

**Change metadata only through fae.** Use ``set``, ``rm`` and ``edit`` rather
than editing files under ``.fae`` by hand. FAE uses locks so that concurrent
changes can all be applied, and other tools do not honour them, so a hand edit
can overwrite a change made at the same time. Each metadata file also holds
the entries for many tracked files, and a single mistake can make all of them
unreadable. To edit metadata by hand, use ``fae <path> edit``, which checks
your changes and applies them safely.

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

Shared Repositories and File Permissions
----------------------------------------

FAE does not control access to metadata itself. It relies on the operating
system's file permissions.

When a repository is shared with a group (``fae share set <group>``), FAE
honours the permissions of the directory that contains ``.fae``, the
repository's root. It gives the files under ``.fae`` the same group and the
same level of access. A repository created in that directory with
``fae init`` does the same automatically.

A repository shared with a group can be set up in one of two ways. They differ
in whether users outside the group can read the metadata.

**Group-only** (root prepared as ``2770``): only members of the group can read
the metadata.

.. include:: ../api/snippets/set_get/test_43_1.rst

**Group-readable** (root prepared as ``2775``): members of the group can read
and write the metadata, and any user on the system can read the files under
``.fae``. These files contain each tracked file's path, a hash of its
contents, and its metadata.

.. include:: ../api/snippets/set_get/test_43_4.rst

In both cases, only the group has write permission on ``.fae``.

**FAE checks that permissions are consistent.** The files under ``.fae`` record
each tracked file's path, a hash of its contents, and its metadata. If more
users can read ``.fae`` than can read the file it describes, those users would
learn about a file they cannot open. To avoid creating that mismatch, FAE
declines, with exit code ``78``, to record metadata for such a file. The
message says who can read ``.fae``, shows the modes of the file and of
``.fae``, and gives the ways to resolve it:

.. include:: ../api/snippets/set_get/test_43_2.rst

Once the file is readable by the same users, the same command succeeds:

.. include:: ../api/snippets/set_get/test_43_3.rst

In a group-readable repository the files under ``.fae`` are readable by
everyone, so a file that only the group can read is declined too, and the
suggested fix is ``chmod a+r``:

.. include:: ../api/snippets/set_get/test_43_5.rst

The other option, ``fae share set --private``, stops sharing the repository.
A file can also be kept outside the repository. Files created inside a shared
repository belong to its group automatically, because the directories are
setgid.

.. important::

   FAE is not a security tool. Its permission handling is a consistency check
   that follows the filesystem's permissions and catches common
   misconfiguration.

See :doc:`sharing` for setting up and changing a sharing policy.

