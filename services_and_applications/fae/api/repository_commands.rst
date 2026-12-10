Repository Commands
===================

Repository commands name the command first and act on the repository you are
in, or on FAE itself. Metadata commands, which name a path first, are in
:doc:`metadata_commands`.

.. code-block:: console

   $ fae <command> [subcommand] [options]

.. Exit codes and messages on this page are verified by hand against the
   release these docs describe; pending test-suite snippets.

.. list-table::
   :header-rows: 1
   :widths: 22 48 30

   * - Command
     - What it does
     - Explained in
   * - `fae setup`_
     - Prepare FAE for use on this machine
     - :doc:`../user_guide/installation`
   * - `fae version`_
     - Print the installed version
     - :doc:`../user_guide/installation`
   * - `fae init`_
     - Create a repository, or start using one
     - :doc:`../user_guide/concepts`
   * - `fae status`_
     - Report the repository's state
     - :doc:`../user_guide/status`
   * - `fae cache`_
     - Build, check or clear the find and tab-completion caches
     - :ref:`find-cache`, :doc:`../user_guide/completion`
   * - `fae share`_
     - Share a repository with a group, or stop
     - :doc:`../user_guide/sharing`
   * - `fae subrepo`_
     - Manage the subrepositories recorded in this one
     - :doc:`../user_guide/subrepos`
   * - :doc:`fae plugin <plugin/index>`
     - List, install and trust ingest plugins
     - :doc:`../user_guide/custom_plugins`
   * - `fae daemon`_
     - Manage the background daemon
     - :doc:`../user_guide/daemon`

Every command accepts ``-h``/``--help``. Commands other than ``setup``,
``version`` and ``daemon`` work on the repository containing the current
directory; outside one they exit ``1``. A command line that cannot be parsed
exits ``2``. See :ref:`exit-codes` for the codes shared by all commands.

.. toctree::
   :maxdepth: 2

   plugin/index

.. _cmd-fae-setup:

fae setup
---------

Prepares FAE for use on this machine. Run it once after installing FAE, on
each machine you use.

Syntax
^^^^^^

.. code-block:: console

   $ fae setup

It creates your global state directory, adds a tab-completion line to
``~/.bashrc`` or ``~/.zshrc``, and, unless ``daemon.autostart`` is off,
installs one ``@reboot`` crontab entry and starts the daemon (or replaces one
running an older version). Safe to run again.

Exit Status
^^^^^^^^^^^

``0``; problems with crontab are warnings.

Explained In
^^^^^^^^^^^^

:ref:`installation-setup`; the daemon side in :doc:`../user_guide/daemon`.

.. _cmd-fae-version:

fae version
-----------

Prints the installed version.

Syntax
^^^^^^

.. code-block:: console

   $ fae version
   <version>

The running daemon may be an older version after an upgrade;
``fae daemon status`` shows its version.

Exit Status
^^^^^^^^^^^

``0``.

Explained In
^^^^^^^^^^^^

:doc:`../user_guide/installation`.

.. _cmd-fae-init:

fae init
--------

Creates a repository in the current directory, or starts using an existing
one.

Syntax
^^^^^^

.. code-block:: console

   $ fae init [--register]

On an existing ``.fae`` (a repository a colleague created, or a clone), it
changes no metadata and keeps the sharing policy; it adds the repository to
your list, so your daemon watches it.

Options
^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Option
     - Effect
   * - ``--register``
     - Also record the new repository in the enclosing one, so searches from
       the parent include it without ``--private``. Refused, with a warning,
       for a repository fewer people can read than the parent.

Exit Status
^^^^^^^^^^^

``0``, including when ``--register`` is refused (check with
``fae subrepo ls``); ``1`` if ``fae setup`` has not been run.

Explained In
^^^^^^^^^^^^

:doc:`../user_guide/concepts`; sharing at ``init`` in
:doc:`../user_guide/sharing`.

.. _cmd-fae-status:

fae status
----------

Reports the repository's state: its sharing state, the daemon on this
machine, the number of tracked, present and orphaned paths, the find cache,
and any damaged or orphaned metadata.

Syntax
^^^^^^

.. code-block:: console

   $ fae status [--scan | --no-scan | --dry-run] [--rehash]

Without options, ``status`` spends about one second (``status.scan_budget``)
and reports what it found.

Options
^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Option
     - Effect
   * - ``--scan``
     - Check everything, however long it takes, and look for orphans across
       the whole tree.
   * - ``--no-scan``
     - Report only what is already recorded; read nothing else.
   * - ``--dry-run``
     - Estimate how long ``--scan`` would take; change nothing.
   * - ``--rehash``
     - Also recompute the content hash of every tracked file, and update the
       records that are out of date. Implies ``--scan``; reads every file in
       full. Your metadata is never changed.

Exit Status
^^^^^^^^^^^

Always ``0`` inside a repository, whatever it finds.

Explained In
^^^^^^^^^^^^

:doc:`../user_guide/status`.

.. _cmd-fae-cache:

fae cache
---------

Builds, checks or clears the find and tab-completion caches.

Syntax
^^^^^^

.. code-block:: console

   $ fae cache build  [find | tab-completion | all]
   $ fae cache status [find | tab-completion | all]
   $ fae cache clear  [find | tab-completion | all]
   $ fae cache get    [GROUP]

With no argument, ``build``, ``status`` and ``clear`` act on both caches.
Setting ``find_cache.enabled`` to ``false`` (or ``FAE_FIND_CACHE=0``) stops
``find`` from using the cache.

The find cache checks mapping and metadata changes, including renames or
newly tracked files immediately after a build on filesystems with coarse
timestamps. Concurrent changes can leave a completed build stale; check
``fae cache status find`` and rebuild after writers finish. Caches made with
an incompatible storage format are not reused; the JSON metadata remains
the source for searches.

Subcommands
^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Subcommand
     - Effect
   * - ``build``
     - Rebuild the cache(s) from the metadata. The only way to create the
       find cache, and the only way to drop removed keys and values from the
       tab-completion cache.
   * - ``status``
     - Whether the find cache is fresh or stale, and why, and what the
       tab-completion cache holds. Changes nothing.
   * - ``clear``
     - Remove the cache(s).
   * - ``get``
     - Show the key groups the find cache was built with.

Explained In
^^^^^^^^^^^^

:ref:`find-cache`, :doc:`../user_guide/completion`.

.. _cmd-fae-share:

fae share
---------

Records which POSIX group a repository is shared with, or that it is
private, and applies that policy to the whole ``.fae`` tree.

Syntax
^^^^^^

.. code-block:: console

   $ fae share status
   $ fae share set [--yes]
   $ fae share set <group> [--yes]
   $ fae share set --private [--yes]
   $ fae share set --adopt

Subcommands
^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Subcommand
     - Effect
   * - ``status``
     - Report the recorded policy and whether ``.fae`` matches it. Changes
       nothing, so it is safe in scripts.
   * - ``set``
     - Re-apply the recorded policy, repairing entries that have drifted.
   * - ``set <group>``
     - Share with ``<group>``: record it and apply it across ``.fae``.
   * - ``set --private``
     - Stop sharing, and close the tree on disk.
   * - ``set --adopt``
     - Record the permissions already on ``.fae`` as the policy, changing
       nothing on disk. Use when the modes are right but the record is stale,
       for example after setting permissions by hand.

Options
^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Option
     - Effect
   * - ``--yes``, ``-y``
     - Do not ask before changing permissions.

At a terminal, ``set`` lists the permission changes it will make and asks
first; without a terminal it goes ahead. It lists up to ten entries, in no
particular order:

.. code-block:: text

   fae share set --private will change these permissions:
                    2770 -> 0700  .fae
                    0660 -> 0600  .fae/.gitignore
                    0660 -> 0600  .fae/fae-cache.keys
                    ...
                    ... and <n> more

   Proceed? [y/N]

Answering no prints ``Nothing changed.`` and changes nothing, neither the
permissions nor the recorded policy.

Modes
^^^^^

The modes ``fae share`` applies under ``.fae``:

.. list-table::
   :header-rows: 1
   :widths: 34 18 18 30

   * - Situation
     - Directories
     - Files
     - Notes
   * - Shared, root prepared (setgid + group write)
     - root's mode, e.g. ``2770`` / ``2775``
     - e.g. ``0660`` / ``0664``
     - at ``fae init`` or ``share set <group>``
   * - Shared, root not prepared
     - ``2770``
     - ``0660``
     - default for ``share set <group>``
   * - Shared, same group set again
     - recorded modes
     - recorded modes
     - never re-decided
   * - Private, on disk
     - ``0700``
     - ``0600``
     - applied by ``share set --private``
   * - Private, new files
     - umask derived
     - umask derived
     - FAE maintains no mode

Setgid is always set on shared directories.

Exit Status
^^^^^^^^^^^

``share status`` always exits ``0``. ``share set`` exits:

.. list-table::
   :header-rows: 1
   :widths: 10 90

   * - Code
     - Meaning
   * - ``0``
     - The tree matches the policy.
   * - ``1``
     - A usage error, such as an unknown group.
   * - ``73``
     - Entries owned by other users could not be fixed; each is named with
       its owner.
   * - ``77``
     - You are not a member of the group.
   * - ``78``
     - The change would expose files, such as a recorded subrepository the
       group cannot read, or ``--adopt`` on a ``.fae`` readable by everyone.

Explained In
^^^^^^^^^^^^

:doc:`../user_guide/sharing`.

.. _cmd-fae-subrepo:

fae subrepo
-----------

Manages the subrepositories recorded in this repository.

Syntax
^^^^^^

.. code-block:: console

   $ fae subrepo ls
   $ fae subrepo add <path>
   $ fae subrepo rm <path>

Subcommands
^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Subcommand
     - Effect
   * - ``ls``
     - List every subrepository beneath this one, recorded or not, with a
       note on each.
   * - ``add``
     - Record a subrepository in this one, so searches from here include it.
   * - ``rm``
     - Stop recording a subrepository. Its metadata is untouched.

Exit Status
^^^^^^^^^^^

``0``, including ``rm`` of a subrepository that was not recorded. ``add``
exits ``78`` if fewer people can read the subrepository than this
repository, and ``1`` if ``<path>`` is not a repository.

Explained In
^^^^^^^^^^^^

:doc:`../user_guide/subrepos`.

.. _cmd-fae-daemon:

fae daemon
----------

Manages the background daemon on this machine. Each machine runs its own
daemon, and these commands affect only the one on the machine where you run
them.

Syntax
^^^^^^

.. code-block:: console

   $ fae daemon status
   $ fae daemon start
   $ fae daemon stop
   $ fae daemon restart
   $ fae daemon repos
   $ fae daemon prune [--dry-run] [--yes]

Subcommands
^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Subcommand
     - Effect
   * - ``status``
     - The daemon on this machine: running or not, its process ID and
       version, the global state directory it belongs to, and any duplicate
       daemons. See `Status States`_.
   * - ``start``
     - Make sure a daemon of the installed version is running. Leaves a
       healthy, current daemon alone, so it is safe to run repeatedly, for
       example in a batch job's prologue.
   * - ``stop``
     - Ask the daemon to finish its work and exit; kill it if it has not
       exited after 15 seconds.
   * - ``restart``
     - Replace the running daemon with this version, always.
   * - ``repos``
     - List every repository you have registered, and whether it is present
       on this machine.
   * - ``prune``
     - Remove the registrations of repositories that no longer exist. Lists
       them and asks first. The list is shared by every machine that uses
       your global state directory.

Options
^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Option
     - Effect
   * - ``--dry-run``
     - ``prune``: list what would be removed, and remove nothing.
   * - ``--yes``
     - ``prune``: remove without asking. Required without a terminal.

Status States
^^^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 22 78

   * - State
     - Meaning
   * - ``HEALTHY``
     - Running and responding.
   * - ``STOPPED``
     - No daemon is running.
   * - ``STALE``
     - Running, but has stopped responding. ``fae daemon restart`` replaces
       it.
   * - ``UNKNOWN``
     - FAE cannot tell; see `Platforms`_.
   * - ``DUPLICATE_DAEMON``
     - More than one daemon of yours is running on this machine (one line
       each), followed by ``DUPLICATE DAEMONS DETECTED (this host only)`` and
       which one to stop. Two daemons write metadata at the same time; stop
       the extra one.

``fae daemon status`` shows the daemon's version but does not compare it with
yours; ``fae status`` does.

Platforms
^^^^^^^^^

The daemon runs on any POSIX system. To find, identify and stop daemon
processes, FAE reads ``/proc`` where it is mounted (Linux), and otherwise runs
the POSIX ``ps`` command (macOS and the BSDs).

Without ``/proc``:

* **Install** ``lsof`` **if your system does not have it.** macOS ships
  ``lsof``; most BSDs do not install it by default. FAE uses it to tell which
  global state directory a running daemon belongs to. Without it, FAE still
  recognizes your own daemon, but cannot identify a second daemon of yours
  started with a different ``FAE_GLOBAL_STATE_ROOT``, and treats it as
  belonging to another state directory (see :ref:`daemon-state-dirs`).
* **Daemon start times are known to the second**, rather than exactly. FAE
  uses them to make sure it never signals a process that merely reuses an old
  daemon's process ID.

If the process table cannot be read at all, commands still run: FAE decides
whether a daemon is running from its lock file alone, cannot detect
duplicates, and a failed start is a warning.

Exit Status
^^^^^^^^^^^

``0`` on success, including ``stop`` when no daemon was running. ``start``
exits ``1`` if the daemon fails to start. ``prune`` without a terminal and
without ``--yes`` refuses and exits ``2``.

Explained In
^^^^^^^^^^^^

:doc:`../user_guide/daemon`; daemons on a cluster in :doc:`../user_guide/hpc`.
