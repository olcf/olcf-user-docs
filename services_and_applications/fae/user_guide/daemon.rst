Background Daemon
=================

FAE's background daemon watches your repositories and, when a file is moved
with an ordinary command such as ``mv``, moves its metadata along with it. It
also keeps the content hash FAE stores for each file up to date.

Full syntax, options and exit codes: :ref:`cmd-fae-daemon`.

The daemon is **optional**. Setting, viewing, editing, removing, searching
and ingesting metadata all work without it. It is a convenience, done on a
best-effort basis (see `Best Effort, by Design`_), and you can turn it off
(see `Turning the Daemon Off`_).

.. Example output on this page not taken from a test is verified by hand against the release these docs describe; pending
   test-suite snippets. Paths
   are shown as /path/to/... and the host name as <host>.

What the Daemon Does
--------------------

Metadata belongs to a file's path. Without the daemon, moving a file leaves
its metadata at the old path:

.. code-block:: console

   $ fae data.csv set 'author="Jane"'
   $ mv data.csv results/data.csv
   $ fae results/data.csv get author; echo "exit=$?"
   exit=3

``fae status`` reports the metadata left behind as orphaned, and suggests
where the file may have gone:

.. code-block:: console

   $ fae status
   ...
   Daemon Service Health (<host>)
       STOPPED

   Metadata
       1 tracked, 0 present, 1 orphaned
   ...
   Orphaned Metadata Detected
       data.csv
           possible move:  results/data.csv  (identical content)

With the daemon running, the same move carries the metadata to the new path.
Here a file in ``repo_a`` is renamed:

.. include:: ../api/snippets/mv/test_25_2.rst

.. include:: ../api/snippets/mv/test_25_2a.rst

What It Follows
^^^^^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - When you
     - The daemon
   * - Move or rename a file within a repository
     - Moves its metadata to the new path.
   * - Move a file to another repository, including into or out of a nested
       repository
     - Moves its metadata to the destination repository and removes it from
       the source.
   * - Move or rename a directory
     - Moves the metadata of the directory and of everything inside it.
   * - Move a file onto a file that already has metadata
     - Replaces the destination's metadata with the moved file's.
   * - Change a file's contents
     - Updates the content hash FAE stores for it. Your metadata is not
       changed.
   * - Delete a file
     - Nothing. Its metadata is **kept**, and ``fae status`` reports it as
       orphaned. Remove it with ``fae <path> rm``.
   * - Create a file
     - Nothing. New files are not tracked until you give them metadata.

What It Does Not Follow
^^^^^^^^^^^^^^^^^^^^^^^

* **A move to a directory outside every repository.** The metadata stays at
  the old path, as an orphan. Moving the file back restores it.
* **Anything that happened while the daemon was not running.** A daemon
  does not look for moves or changes made before it started, so those files
  stay orphaned, and their stored hashes stay out of date (see
  `Metadata Did Not Follow a Moved File`_).
* **Moves on another machine.** Each machine runs its own daemon and sees only
  its own changes (see `Running on a Cluster`_).
* **Hard-linked files** (files with more than one name). Their moves are never
  followed.
* **A repository you have just created.** The daemon notices a new
  repository within a couple of seconds of ``fae init``; a move made in that
  moment is missed.

When the daemon cannot follow a move, it records the reason only in its log.
Nothing tells you at the time; ``fae status`` shows the orphan afterwards.

Best Effort, by Design
^^^^^^^^^^^^^^^^^^^^^^

Moving metadata with a file is a **convenience, not a guarantee**. The daemon
reacts to filesystem events, so it works with whatever tool moved the file:
``mv``, ``git mv``, a file manager, or a script. You do not need a special FAE
command to reorganise data, and FAE does not need to wrap the tools you
already use. That is the advantage of the approach. The cost is that FAE only
sees moves that a daemon observes as they happen.

Treat it accordingly. If metadata must not be lost, check with
``fae status`` after reorganising data, especially after work done on another
machine or while the daemon was stopped.

.. _move-matching:
.. _how-moves-are-matched:

How Moves Are Matched
^^^^^^^^^^^^^^^^^^^^^

A filesystem reports most moves as a single rename. A move between
filesystems arrives as a deletion followed by a creation, and the daemon has
to recognise that the new file is the old one. It uses, in this order:

- **The file's identity:** its device and inode. This match does not use the
  content hash, so a plain rename is recognised even when the stored hash is
  out of date. Because the kernel reuses freed inodes, a matching inode is
  accepted only if it is the same file: the birth time must match where the
  filesystem reports one, and otherwise the modification time must equal the
  one FAE recorded. A different birth time or modification time means a new
  file, and the metadata is not moved.
- **Its content hash (BLAKE3)**, for files with content, when the inode does
  not match (a copy followed by a delete, or a move to another filesystem).
  The new file must appear within about 8 seconds of the old one disappearing.
- **For directories, a hash of the names of their direct children**, within
  the same window. Files and subdirectories both count; contents are never
  read. Adding, removing or renaming a direct child changes it; editing file
  contents or anything deeper does not.
- **The name,** for empty files and empty directories, which have no content
  to hash. The new path must appear within a fraction of a second of the
  delete (see Limitations_).

Equal content or an equal name is not enough on its own. When both paths have
filesystem identities on the same device and they are known to be different
files, the pairing is refused. Deleting one file and creating an identical
file elsewhere does not transfer the deleted file's metadata to an unrelated
file. A new name for a file that still exists under its old name (a hard link)
is never a move.

When any check refuses a match, FAE does nothing rather than guess. The
metadata stays at the old path as an orphan, and ``fae status`` lists it with
any candidate new locations.

**Stale fingerprints.** A file's stored hash and modification time are kept
current only by a running daemon. A file edited while none was running keeps
its old values (a directory's hash goes stale the same way when entries are
added, removed or renamed). Looking up metadata at the file's current path is
unaffected. If the file is later moved:

* On a filesystem that reports birth times, a plain rename is still
  recognised by its inode.
* Where birth times are unavailable, the stale modification time makes the
  daemon treat the inode as reused, and the move is refused.
* A move that needs the hash is not recognised. In practice that means a move
  to another filesystem. Moves between filesystems are look like creation and
  deletion events as opposed to move events. The copy has a different inode, so
  the two are known to be different files. FAE compares the stored hash with
  the hash of the file at its new path, and a stale hash describes the old
  contents, so the two differ. The metadata stays at the old path as an orphan,
  and ``fae status`` reports no "identical content" match for it.

``fae status --rehash`` refreshes the hash, modification time and identity
FAE has recorded for every tracked file on disk. Run it before such a move,
not after: once the move has been missed, the record is orphaned and
``--rehash`` does not visit it.

Starting and Stopping
---------------------

``fae setup``
^^^^^^^^^^^^^

``fae setup`` (see :ref:`installation-setup`) starts the daemon, or replaces
a running one that is a different version from the installed FAE or is not
responding:

.. code-block:: console

   $ fae setup
   Daemon started (v<version>).

It prints ``Daemon already running (v<version>).`` when the right version is
already running, and ``Daemon replaced with v<version>.`` when it replaced one.

So that the daemon starts again after a reboot, ``fae setup`` also adds one
``@reboot`` entry to your user crontab that starts the daemon from the
installation you ran setup from. It first removes every earlier entry that
starts a FAE daemon, from this or any other installation; your other cron
jobs are left alone. If crontab is not available, setup warns, adds nothing,
and carries on:

.. code-block:: text

   WARNING no crontab @reboot launcher was installed: <reason>.
     The daemon will not start by itself after a reboot; the next fae command that needs it starts it (or run `fae daemon start`).

Starting Automatically
^^^^^^^^^^^^^^^^^^^^^^

You rarely need to start the daemon yourself. ``fae <path> set``, ``get``,
``rm``, ``edit``, ``find`` and ``ingest``, and ``fae init``, each make sure a
daemon is running first: they start one if none is, and replace one that is
out of date. This is silent when it works; if it fails, the command prints a
warning and carries on without the daemon:

.. code-block:: text

   WARNING unable to ensure fae daemon is running: <reason>

.. note::

   **Unverified example.** The wording of this warning is confirmed in the
   FAE source, but it could not be reproduced in a run.

Replacing an out-of-date daemon stops it first, which can add up to about 30
seconds to that one command. ``fae status`` and the other repository commands
never start the daemon.

Turning the Daemon Off
^^^^^^^^^^^^^^^^^^^^^^

Set ``daemon.autostart`` to ``false`` in your user config file,
``~/.fae-global/config.json``:

.. code-block:: json

   {"daemon": {"autostart": false}}

or set ``FAE_DAEMON_AUTOSTART=0``, which takes precedence over the file. The
setting can only be made in your user file, not in a repository's
``.fae/config.json`` (see :doc:`../api/configuration`). With it off, no command
starts the daemon, and ``fae setup`` neither starts it nor adds a crontab
entry. Setup says so, and lists any entry left by an earlier setup:

.. code-block:: text

   INFO daemon.autostart is off (FAE_DAEMON_AUTOSTART): no daemon was started and no @reboot launcher registered.
     Run `fae daemon start` to start one by hand.
     Your crontab still has a fae launcher from an earlier setup, which starts the daemon at boot; remove it with `crontab -e` if it should not:
       @reboot /path/to/venv/bin/fae-daemon

Turning autostart off does not stop a daemon that is already running; run
``fae daemon stop``.

Starting and Stopping by Hand
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. code-block:: console

   $ fae daemon start
   Daemon started (v<version>).
   $ fae daemon start
   Daemon already running (v<version>).
   $ fae daemon restart
   Daemon restarted (v<version>).
   $ fae daemon stop
   Daemon stopped.

``start`` is safe to run repeatedly, for example in a batch job's prologue
(with ``stop`` in the epilogue). ``restart`` always replaces the running
daemon.

Killing the daemon yourself, even with ``kill -9``, does not stop the next
``fae daemon start`` from working. But anything it was in the middle of, such
as a move it had seen only half of, is lost. Use ``fae daemon stop``.

Checking the Daemon
-------------------

``fae daemon status`` reports the daemon on this machine, and the global
state directory it belongs to:

.. include:: ../api/snippets/mv/test_10_2.rst

The states it can report are listed in :ref:`cmd-fae-daemon`. It shows the
daemon's version but does not compare it with yours. ``fae status``, run in a
repository, does: it warns when the daemon is older than the FAE you are
running, and says whether the daemon is watching this repository:

.. code-block:: text

   Daemon Service Health (<host>)
       HEALTHY v<version> — watching this repository

A repository the daemon is not watching is shown as ``NOT watching this
repository``, usually because you have not run ``fae init`` in it yourself
(see :doc:`concepts`). See :doc:`status` for the rest of ``fae status``.

The Repositories It Watches
---------------------------

The daemon watches every repository you have run ``fae init`` on, as listed in
your global state directory. ``fae daemon repos`` lists them, and whether each
is present on this machine:

.. code-block:: console

   $ fae daemon repos
   Registered repositories, as seen from <host>:
     present  /data/run7
     absent   /path/to/project  (ENOENT)

The reason for an absent repository is the system's error name (``ENOENT``
means it does not exist; ``ESTALE``, ``EIO`` or ``EACCES`` usually mean a
filesystem problem), or ``not a directory`` or ``no .fae directory``.

``fae daemon prune`` removes the entries of repositories that certainly no
longer exist: the path, or its ``.fae`` directory, is gone. Repositories
absent for any other reason, such as a filesystem that is not mounted here,
are listed and kept. It shows what it would remove and asks first; without a
terminal it needs ``--yes``, and ``--dry-run`` only lists:

.. code-block:: console

   $ fae daemon prune --dry-run
   No longer exist on <host>:
     /path/to/project

   The registry (/home/bob/.fae-global/repositories.json) is shared by every host that uses this state directory; a removed entry is removed for all of them. No repository files are touched.
   Dry run: nothing removed.

.. warning::

   The list of repositories is shared by every machine that uses your global
   state directory, which on a cluster usually means every node. Pruning on
   one node removes the entry for all of them, including for a repository
   that exists only on another node, such as one under ``/tmp``. ``prune``
   warns when an entry it would remove is under ``/tmp``, ``/var/tmp`` or
   ``/dev/shm``. Prune from a node that can see all your repositories.

Removing an entry does not touch the repository; ``fae init`` in it adds it
back.

Running on a Cluster
--------------------

There is one daemon per user per machine, and each sees only its own
machine's changes. Starting daemons on login nodes, using them in batch jobs,
and the other cluster considerations are covered in :doc:`hpc`.

**Use one global state directory per machine.** A daemon serves one global
state directory, and FAE is designed to run only one daemon of yours on a
machine. If you use several state directories (``FAE_GLOBAL_STATE_ROOT``), a
daemon for one may refuse to start while a daemon for another is running (see
`The Daemon Will Not Start`_).

The daemon's lock file and log are kept in your global state directory (see
:ref:`daemon-files`).

Troubleshooting
---------------

.. _metadata-did-not-follow:

Metadata Did Not Follow a Moved File
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

If the daemon was not running when files were moved, renamed or edited:

* **Moved files are orphaned.** ``fae status`` lists them and, when a
  file with identical content exists in the repository, names it as a
  possible move. To restore the metadata, move the file back to the path the
  metadata was recorded at. The metadata applies again at once, with or
  without a daemon. There is no command that moves orphaned metadata to a
  file's new path; set it there again, and remove the orphan with
  ``fae <old path> rm``.
* **Stored hashes are out of date** for files edited meanwhile, and an
  out-of-date hash can stop a later move being recognised. ``fae status
  --rehash`` brings every hash up to date (see :doc:`status`).

Starting the daemon afterwards fixes neither: it only follows what happens
from then on. The daemon's log records every move it could not follow (see
:ref:`daemon-files`).

.. _daemon-state-dirs:

The Daemon Will Not Start
^^^^^^^^^^^^^^^^^^^^^^^^^

If you use several global state directories (``FAE_GLOBAL_STATE_ROOT``), a
daemon for one refuses to start while a daemon for another is running, and
``fae daemon start`` reports only:

.. code-block:: text

   ERROR Daemon exited with code 1 before becoming healthy.

The reason is in the daemon log of the state directory you were starting it
for (see :ref:`daemon-files`): ``a fae daemon is already running against a
different global state directory``, with the process ID and directory of the
one running. Stop that daemon first, using its own state directory:
``FAE_GLOBAL_STATE_ROOT=<its root> fae daemon stop``.

``fae daemon status`` showing ``UNKNOWN`` means FAE cannot read the process
table; see the platform notes under :ref:`cmd-fae-daemon`.

.. _daemon-limitations:

Limitations
-----------

* **Empty files and directories** moved between filesystems are matched by
  name alone (see `How Moves Are Matched`_), which can match the wrong file.
  :doc:`roadmap` describes planned improvements using extended attributes.
* **Moves are followed only as they happen**, on the machine where they
  happen (see `What It Does Not Follow`_).

See Also
--------

* :ref:`cmd-fae-daemon`: syntax, subcommands, status states and platforms
* :doc:`status`: finding orphaned metadata and out-of-date hashes
* :doc:`hpc`: daemons on login nodes and in batch jobs
* :ref:`daemon-files`: the daemon's lock file and log
* :doc:`../api/mv/index`: tested examples of moves
