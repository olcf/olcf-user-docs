HPC and Shared Filesystems
==========================

FAE is built for HPC centres: home directories and project spaces on shared
or parallel filesystems such as NFS and Lustre, used from many login,
data-transfer and compute nodes, by several people at once. Each section
below gives one design decision that matters there, what it means for you,
and the page with the details.

Settings and the files FAE keeps: :doc:`../api/configuration`.

One Daemon per User per Node
----------------------------

Moving metadata with a file relies on filesystem events, and the kernel only
reports events for changes made on its own machine. So each user runs their
own daemon on each node, and a move is followed only if your daemon is
running on the node where the move happens. Moving metadata with a file is a
best-effort convenience (see :doc:`daemon`).

Daemons on different nodes, and daemons of different users watching the same
shared repository, run side by side without interfering. Your daemon's lock
and log are named after the node, so one home directory shared across nodes
holds a separate lock and log for each.

**Starting at boot.** Unless ``daemon.autostart`` is off, ``fae setup``
installs a single ``@reboot`` entry in your crontab (re-running it does not add another, and other cron jobs are
left alone). Crontabs are kept per node, so run ``fae setup`` on each node you
use. Where user crontabs are not allowed, setup warns and carries on; rely on
lazy start or the job-script pattern below.

**Lazy start.** ``fae <path> set``, ``get``, ``rm``, ``edit``, ``find`` and
``ingest``, and ``fae init``, start a daemon if none is running on the node,
or replace one running an older version. If that fails, the command prints a
warning and still runs. ``fae status`` never starts one. To turn lazy start
off everywhere, set it in your user config file, which every node shares
through your home directory:

.. code-block:: json

   {"daemon": {"autostart": false}}

or set ``FAE_DAEMON_AUTOSTART=0`` in the environment. See :doc:`daemon`.

**Site policies.** HPC centres may clear out background services when a
login session ends, a job finishes, or a node is cleaned up. Check your site's
policy before relying on a persistent daemon. Run ``fae daemon status`` on
the node where you will move files, and start it within the permitted job or
session. Restarting it later cannot recover filesystem events missed while
it was stopped; check ``fae status`` for orphaned metadata after such a gap.

**In batch jobs.** Start the daemon at the beginning of a job that moves
files, and stop it at the end. ``fae daemon start`` is safe to call when a
daemon is already running: it leaves a healthy, current daemon alone.
``fae setup`` must have been run once (on any node) beforehand.

.. code-block:: bash

   #!/bin/bash
   #SBATCH ...
   fae daemon start          # ensure this node's daemon is running
   cd /project/phoenix
   mv raw/run_042.h5 processed/
   fae daemon stop           # optional: stop it when the job ends

.. note::

   **Unverified example.** It needs a batch scheduler, which could not be run here.

**Large trees.** The daemon uses one inotify watch per directory. On very
large trees this can reach the Linux per-user limit
(``fs.inotify.max_user_watches``), which is a kernel setting your system
administrator controls. Directories it cannot watch are named in the daemon
log, and moves in them are not followed.

**Your repository list is shared by every node.** ``fae daemon prune``
removes the entries of repositories that no longer exist *on the node you run
it on*, for every node. Run it from a node that can see all your
repositories, and take care with repositories under node-local directories
such as ``/tmp`` (see :doc:`daemon`).

.. _locking-across-nodes:

Locking Across Nodes
--------------------

FAE keeps simultaneous writers from damaging each other's changes with
``flock`` locks on small files inside ``.fae``. **On a shared filesystem
those locks protect writers on different nodes only if the filesystem honours
them across nodes.** On a mount where locks are enforced only within each
node, every single-node use works, but two nodes writing the same repository
at the same time can lose changes. FAE cannot tell these mounts apart, and
does not warn.

**Lustre.** The client mount option decides it, and it is set per client
node:

* ``flock``: locks are coherent across the cluster. Required for using one
  repository from several nodes at once.
* ``localflock``: locks work, but only within each node. **Not safe** for
  writing from several nodes.
* neither (``noflock``, the default): locks fail with "Function not
  implemented", and FAE commands that write report an error.

Check on each node you use:

.. code-block:: console

   $ grep lustre /proc/mounts

**NFS.** The Linux NFS client implements ``flock`` with the NFS lock
protocol, so locks are coherent across nodes when locking works on the mount.
Mounts with ``nolock``, or with ``local_lock=flock`` or ``local_lock=all``,
keep locks within the node, with the same risk as ``localflock``.

**To test a mount directly**, hold a lock on one node and try to take it on
another:

.. code-block:: console

   node1$ flock -x /project/phoenix/locktest -c 'sleep 30'
   node2$ flock -n -x /project/phoenix/locktest -c 'echo ACQUIRED' || echo BLOCKED

.. note::

   **Unverified example.** It needs two nodes, which could not be run here; on one node the
   second command prints ``BLOCKED``.

``BLOCKED`` means locks are coherent across nodes. ``ACQUIRED`` means they are
not: write to a repository from one node at a time, or ask your system
administrators about the mount options. Some sites choose ``localflock`` on
purpose, to reduce load on the filesystem.

Locking and Simultaneous Writers
--------------------------------

Several users, on several nodes, can change metadata in the same repository
at the same time, on a filesystem whose locks work across nodes (see
`Locking across nodes`_). ``set``, ``rm`` and ``ingest`` wait for each other,
so both changes land; ``edit`` never overwrites a change made while you were
editing. A ``fae`` process killed while holding a lock never leaves metadata
half-written, and other users can continue. See :doc:`architecture`.

Keeping Load on the Metadata Server Low
---------------------------------------

On a parallel filesystem, every file created and every ``stat`` or ``open``
is work for the metadata server. FAE's storage is designed around that:

* **Few files in .fae.** Metadata is packed into shard files of at most
  about 1,024 entries each, and the number of shards doubles as a repository
  grows, so ``.fae`` holds far fewer files than the repository tracks. See
  :doc:`../api/configuration`.
* **Searches read shards, not files.** ``find`` reads each shard once
  without taking a lock, rather than opening one file per tracked path.
* **The find cache is built on request.** ``fae cache build`` creates a
  cache that lets ``find`` skip metadata that cannot match. It is never built
  as a side effect of other commands. See :ref:`find-cache`.
* **fae status is time-boxed.** By default it spends about one second
  checking the repository and reports what it found; ``fae status --scan``
  checks everything. See :doc:`status`.

Batch Jobs
----------

A batch job has no terminal, which changes three things:

* **Plugins you have not approved are skipped.** Ingest cannot ask whether to
  trust a plugin, so it skips the files of any plugin you have not approved
  and exits ``1`` if nothing was ingested. Approve plugins beforehand, on a
  login node, with ``fae plugin trust`` (see :doc:`custom_plugins`).
* **Give** ``set`` **an empty standard input** in job scripts and loops:
  ``fae "$f" set 'k=v' < /dev/null``, or pipe the paths to ``fae - set``. ``set``
  reads all of standard input when it is not a terminal, so in a ``while read``
  loop it swallows the rest of the list, and where standard input is left open
  it waits (see :ref:`pipelines`).
* **Prompts are skipped or refused.** ``fae share set`` goes ahead without
  asking. ``fae plugin install`` over an installed plugin cancels, and
  ``fae daemon prune`` refuses, unless given ``--yes``.

**Ingest uses the CPUs you give it.** ``FAE_CONCURRENCY`` is the number of
plugin processes ingest runs at once. Set it to what the job reserved, for
example ``FAE_CONCURRENCY=$SLURM_CPUS_PER_TASK fae . -r ingest``; plugins are
told their share (see :doc:`../api/ingest/index`).

Shared Project Spaces
---------------------

A repository created with ``fae init`` in a group-owned project directory
with the setgid bit and group write is shared with that group from the
start. Every member can then read and write all of its metadata, including
the paths and content hashes of every tracked file. See :doc:`sharing` for
the full rules, including what FAE refuses to record.

**Users and groups must match across nodes.** The filesystem stores numeric
user and group IDs. A user or group with a different number on another node
is, to the filesystem, a different user or group, so the same account must
have the same uid, and the share group the same gid, on every node that uses
the repository.

**Repairing permissions is limited to what you own.** Only a file's owner
(or root) can change its mode or group. In a repository several people have
written to, ``fae share set`` repairs what it can, names every entry it could
not repair together with its owner, and exits ``73``. Each named owner then
runs ``fae share set`` once.

**Copies and clones are not shared.** The sharing policy is stored per
machine and is not committed to git, and a clone's files get your umask. Run
``fae share set <group>`` in a fresh clone or copy to share it, or ``fae
share set --private`` to keep it to yourself (see :ref:`versioning-with-git`).

**Every member runs fae init once.** The list of repositories a daemon
watches is per user, so each member of the group runs ``fae init`` in the
repository's root, once, to add it to their own list (see :doc:`concepts`).

Home Directory Quotas
---------------------

Home directories on HPC systems are often small. Two things FAE keeps there
can grow:

* **Plugin environments.** Each plugin's Python environment is kept in your
  global state directory, ``~/.fae-global/plugins``. Set ``FAE_PLUGIN_STORE``
  to keep them on a larger filesystem, for example a project or scratch area
  that every node you ingest from can reach.
* **The daemon log**, which is rotated at 10 MiB with two old copies, per
  node.

``FAE_GLOBAL_STATE_ROOT`` moves the whole global state directory. Use one
global state directory for each machine, and the same one for the daemon and
your commands (see :doc:`daemon`).

Where You Install FAE
---------------------

On most clusters your home directory is shared by every login, data-transfer
and compute node, and so are your shell startup file and your FAE settings.
FAE remembers where it was installed, so it works best when it is installed at
a path that is the same on every node you use.

**Where to install.** Choose a location that every node can reach at the same
path, such as your home directory or a shared project space. Avoid node-local
locations such as ``/tmp`` or ``/usr/local``, which exist only on one machine.
If your site mounts the same filesystem at different paths on different nodes,
choose a path that is the same everywhere, or ask your system administrators
for one.

**What you see when the path differs.**

* **Tab completion works on some nodes and not on others.**
* **A plugin works on one node but running the fae ingest commands reports its
  environment as unusable on another.** Check with ``fae plugin ls``.

**How to fix it.**

* If FAE is installed on a node-local disk, reinstall it at a path every node
  can reach, then run ``fae setup`` again.
* If the same installation appears at different paths on different nodes, ask
  your system administrators for a common path.
* For a plugin that is unusable on one node, run ``fae plugin install`` from
  that node to rebuild its environment.
* Run ``fae setup`` once, after FAE is in its final location, and not on
  each node: running it on a second node adds a second entry, and only the
  last one is used.

What Has Been Tested
--------------------

The multi-user test suite (``fae_test_suite/tests/shared``) drives two real
user accounts against one repository. Its recorded runs, listed below, were
made on earlier releases; treat them as a record of what has been tried, not
as a result for the current release.

.. list-table::
   :header-rows: 1
   :widths: 25 15 60

   * - Environment
     - Nodes
     - Result
   * - Local disk
     - 1
     - All checks passed
   * - NFS
     - 2
     - All but one check passed (a subrepository check failed)
   * - Lustre (virtual machines)
     - 2
     - Passed

Troubleshooting
---------------

Changes Lost When Writing From Several Nodes
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The filesystem's locks are probably enforced only within each node. Check
the mount options, and test the mount from two nodes (see
`Locking Across Nodes`_). Until it is fixed, write to the repository from one
node at a time.

Writes Fail With "Function Not Implemented"
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The Lustre client is mounted without ``flock`` or ``localflock``, so locks
are not available at all. Ask your system administrators for the ``flock``
mount option (see `Locking Across Nodes`_).

Moves in a Large Tree Are Not Followed
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The daemon may have reached the per-user inotify limit
(``fs.inotify.max_user_watches``). Directories it cannot watch are named in
the daemon log (see :ref:`daemon-files`); ask your system administrator to
raise the limit.

.. _hpc-limitations:

Limitations
-----------

* **FAE does not detect a mount whose locks are node-local**, and does not
  warn (see `Locking Across Nodes`_).
* **Parallel filesystems.** FAE has been tested and confirmed working on OLCF
  Data Transfer Nodes (DTNs), including cross-repository moves between Lustre
  filesystems and DTN local storage. GPFS has not been tested. If you
  encounter issues on GPFS or other parallel filesystems, please report them.
* **Moves are followed only on a node where your daemon is running** (see
  `One Daemon per User per Node`_).

See Also
--------

* :doc:`daemon`: what the daemon follows, and running it
* :doc:`sharing`: sharing a repository with a group
* :doc:`architecture`: concurrency and what FAE guarantees
* :doc:`status`: checking a repository after work on other nodes
* :doc:`../api/configuration`: ``FAE_CONCURRENCY``, ``FAE_PLUGIN_STORE`` and
  ``FAE_GLOBAL_STATE_ROOT``
