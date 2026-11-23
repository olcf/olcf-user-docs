Configuration
=============

Every FAE setting can be set with an environment variable or in a config
file: one in the repository, one for you. The files FAE keeps on disk, in
each repository and in your global state directory, are described below.

.. Example output on this page is verified by hand against the release these docs describe; pending
   test-suite snippets.

Settings
--------

.. _settings-precedence:

Precedence
^^^^^^^^^^

Where a setting is set in more than one place, this order decides, highest
first:

.. list-table::
   :header-rows: 1
   :widths: 5 45 50

   * - #
     - Source
     - Example
   * - 1
     - The setting's ``FAE_*`` environment variable
     - ``export FAE_CONCURRENCY=8``
   * - 2
     - The repository's ``.fae/config.json``
     - ``{"concurrency": 8}``
   * - 3
     - Your user config, ``~/.fae-global/config.json``
     - ``{"concurrency": 8}``
   * - 4
     - ``$VISUAL``, then ``$EDITOR`` (the editor only)
     - ``export EDITOR=nano``
   * - 5
     - The built-in default
     -

There are no command-line options for these settings.

Config Files
^^^^^^^^^^^^

``.fae/config.json``
   Settings shared by everyone working on the repository. It is committed with
   the repository. Only the nearest repository's file applies: a
   subrepository does not inherit its parent's.

``~/.fae-global/config.json``
   Your own settings, in your global state directory. It moves with
   ``FAE_GLOBAL_STATE_ROOT``. FAE ignores it, with a warning, if another user
   owns it or can write to it.

FAE only reads these files; create and edit them yourself. A value FAE cannot
use (the wrong type, an unknown key, a key not allowed in that file, or a file
that is not valid JSON) is reported once and ignored, and the next source in
the order applies. A bad setting never stops a command.

A dotted setting name is a nested object in the file. This example is a user
file; in a repository's ``.fae/config.json``, ``editor`` and
``daemon.autostart`` are ignored with a warning:

.. code-block:: json

   {
     "version": 1,
     "editor": "nano",
     "concurrency": 8,
     "status": {"scan_budget": 2.0},
     "find_cache": {"enabled": false},
     "daemon": {"autostart": false}
   }

Available Settings
^^^^^^^^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 25 30 25

   * - Setting
     - Environment variable
     - Default
     - Allowed in
   * - ``editor``
     - ``FAE_REPO_EDITOR``
     - ``$VISUAL``, ``$EDITOR``, then ``vi``
     - user file
   * - ``concurrency``
     - ``FAE_CONCURRENCY``
     - 4 (fewer on small machines); clamped to 1-64
     - repository and user files
   * - ``status.scan_budget``
     - ``FAE_STATUS_SCAN_BUDGET``
     - ``1.0`` seconds; ``fae status --scan`` ignores it
     - repository and user files
   * - ``find_cache.enabled``
     - ``FAE_FIND_CACHE``
     - ``true``
     - repository and user files
   * - ``daemon.autostart``
     - ``FAE_DAEMON_AUTOSTART``
     - ``true``
     - user file

Booleans accept ``true``/``false``, ``1``/``0``, ``yes``/``no`` and
``on``/``off``.

**The editor can only be set in your user file.** ``fae <file> edit`` runs it,
and a repository's committed ``.fae/config.json`` must not choose the program
that runs on the machine of whoever clones it. For the same reason your own
``editor`` setting comes before ``$VISUAL`` and ``$EDITOR``, as git's
``core.editor`` does.

``daemon.autostart`` is user-only because the daemon is per user, and it may
be started before any repository is involved.

Environment-Only Variables
^^^^^^^^^^^^^^^^^^^^^^^^^^

These locate the config files themselves, or decide which code FAE runs, so
a config file cannot set them:

- ``FAE_GLOBAL_STATE_ROOT``: moves the global state directory, and with it
  the user config file, to ``$FAE_GLOBAL_STATE_ROOT/.fae-global``. The daemon
  and the CLI must use the same value.
- ``FAE_WORK_DIR``: the directory FAE works from, instead of the shell's. It
  also decides which repository's ``.fae/config.json`` applies.
- ``FAE_PLUGIN_STORE``: where plugins' Python environments and private copies
  are kept, instead of ``~/.fae-global/plugins``. Useful where home
  directories have small quotas.
- ``FAE_PLUGIN_TRUST_FILE``: the file recording which plugins you trust,
  instead of ``~/.fae-global/plugin_trust.json``.
- ``FAE_PLUGIN_TRUST``: set to ``all`` to run every plugin without asking and
  without recording an approval. Meant for automated environments such as CI;
  see :doc:`../user_guide/custom_plugins`.

.. _plugin-configuration:

Plugin Configuration
--------------------

Plugins are installed per repository, in ``.fae/plugins/ingest/<name>/``.
Each has a ``plugin.json`` manifest. FAE checks it against the schema in its
source, ``fae/plugin/plugin.schema.json``, when the plugin is installed, and
**refuses any field it does not define**, so a misspelt field is an error
rather than being ignored. Point an editor at a copy of that schema with
``$schema`` to have it check the file as you write it.

Required fields:

``name``
   Letters, digits and underscores, not starting with a digit
   (``[A-Za-z_][A-Za-z0-9_]*``): ``fae_nwchem``, not ``fae-nwchem``. How
   ``--use`` and ``fae plugin ls`` refer to the plugin.
``version``
   A semantic version, ``MAJOR.MINOR.PATCH``. Metadata written by one major
   version is not replaced by another unless ``ingest --upgrade``.
``provides``
   Every top-level metadata key the plugin writes. FAE records that the
   plugin owns these keys, and refuses a file for which the plugin prints any
   other.

Optional fields:

``description``, ``authors``, ``license``
   Information only.
``file_rules``
   Which files the plugin handles: ``supported_extensions`` and
   ``unsupported_extensions`` (each ``".ext"``, or ``"*"`` for any), and
   ``supported_filenames`` and ``unsupported_filenames`` (exact file names,
   case-sensitive).
``dir_rules``
   The same, for directories the plugin reads as a whole, plus ``contains``:
   names that must all be directly inside a directory for the plugin to
   claim it.
``execution``
   Warm-fork start-up: ``runner`` (``"python-fork-v1"``), ``entrypoint``
   (default ``"bin/plugin.py:main"``) and ``preload_modules``.
``output``
   ``"document"`` (the default): the plugin prints one JSON object for the
   path. ``"subtree"``: it reads a directory and prints one record per path
   beneath it. Needs ``dir_rules``.
``parallel``
   ``true`` for a subtree plugin that uses several CPUs itself: it runs alone,
   with the whole ``concurrency`` budget.
``parameters``
   A JSON Schema for settings the plugin accepts, given with
   ``ingest --param NAME=VALUE``.
``inputs``
   Named files the plugin reads, given with ``ingest --input NAME=PATH``.
``remote``
   Where the plugin is published (``url``, ``type``, ``tag``, ``path``,
   ``sha256``). Shown when someone reviews the plugin, and checked against
   the copy when the URL is ``https``.

See :doc:`../user_guide/custom_plugins` for writing a plugin and
:doc:`ingest/index` for directory plugins, parameters and plans.

Example ``plugin.json``, from the NWChem plugin:

.. code-block:: json

    {
      "name": "fae_nwchem",
      "version": "0.0.1",
      "provides": ["nwchem"],
      "description": "A NWChem metadata ingestion engine",
      "authors": ["Joshua Brown"],
      "license": "MIT",
      "file_rules": {
        "supported_extensions": [".nw"],
        "unsupported_extensions": []
      },
      "execution": {
        "runner": "python-fork-v1",
        "entrypoint": "bin/plugin.py:main"
      }
    }

A plugin's Python environment, and the private copy of its files that ingest
actually runs, are not kept in the repository but in your global state
directory (see :ref:`global-state`).


Storage Structure
-----------------

Local Repository (``.fae/``)
^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Every store that grows with the number of tracked files is *sharded*: entries
are packed into JSON shard files of roughly 1,024 entries each, and the shard
count doubles as the repository grows. A repository starts with one shard per
store. This keeps the number of files under ``.fae``, and so the inode count,
growing far more slowly than the number of tracked files; one file per
tracked path would cost four inodes per file.

.. code-block:: text

   .fae/
   ├── .gitignore                      # Written by fae init; excludes everything machine-local or derived
   ├── local.json                      # Sharing policy (machine-local, git-ignored; see Sharing)
   ├── config.json                     # Repository settings (optional, committed; see Settings)
   ├── subrepo.json                    # Child repositories recorded in this one (see Nested repositories)
   ├── fae-cache.keys                  # Tab-completion key cache (derived, git-ignored)
   ├── fae-cache.values                # Tab-completion value cache (derived, git-ignored)
   ├── fae-cache.find.sqlite           # Find cache, built by `fae cache build` (derived, git-ignored)
   ├── watch_token.<host>.<uid>        # Identifies the daemon watching this repo (git-ignored)
   ├── mapping/
   │   ├── manifest.json               # Shard count, hash function, split progress
   │   ├── 0000.json                   # {"relative/path": "<uuid>", ...}
   │   └── ...
   ├── metadata/
   │   ├── user/                       # User documents: the only metadata `find` searches
   │   │   ├── manifest.json
   │   │   ├── 00000000.json           # {"<uuid>": {"v": <generation>, "record": <document>}, ...}
   │   │   └── ...
   │   └── fae/                        # FAE records: content hash, inode, mtime, ingest provenance
   │       ├── manifest.json
   │       ├── 00000000.json
   │       └── ...
   ├── ingest/
   │   └── registry.json               # For each plugin@version, the keys it provides
   ├── status/                         # Written by `fae status`: last scan summary, damage markers
   ├── schema/                         # Created empty by fae init
   └── plugins/
       └── ingest/
           ├── <plugin_name>/          # One installed plugin
           │   ├── bin/
           │   │   └── plugin.py       # Plugin entry point
           │   ├── plugin.json         # Plugin manifest
           │   └── requirements.txt    # Plugin dependencies
           └── ...

The tree leaves out lock files. Each shard, each ``manifest.json``, the
caches and each plugin's ``plugin.json`` have a hidden ``.<name>.lock`` file
beside them, and each store has a ``.growth.lock``; all are used for locking
and ignored by git. ``ingest/registry.json`` appears after the first ingest. Shard and lock files are FAE's internal format: read them
freely, but change metadata only through ``fae`` commands (including
``fae <path> edit``), because a hand edit to a shard bypasses locking and can
affect every entry in it. ``fae mapping get <path>`` shows the UUID a path is
stored under.

Repositories created before sharding (one ``<uuid>.json`` file per tracked
file) are refused by current FAE versions and must be re-created.

.. _versioning-with-git:

Versioning ``.fae`` With Git
^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``.fae`` is designed to be committed to git, with or without the data it
describes. ``fae init`` writes ``.fae/.gitignore``, which leaves out
everything that is derived or belongs to one machine:

.. code-block:: text

   fae-cache.*              # find and tab-completion caches
   **/*.lock                # lock files
   *.lock
   watch_token*             # which daemon is watching, per machine
   plugins/ingest/*/venv/   # plugin environments, as older versions kept them
   local.json               # the sharing policy

Everything else is committed: the mapping, both metadata stores, the ingest
registry, ``subrepo.json``, ``config.json`` and each plugin's own files.

**What works straight after a clone.** All the metadata is there: ``get``,
``set`` and ``find`` work at once.

**What to do after cloning:**

1. **Decide who can read it.** The sharing policy is not committed, and git
   creates the clone's files with your umask, so with a common umask such as
   ``022`` the clone's ``.fae`` is readable by everyone on the machine.
   ``fae share status`` reports this as a conflict. Run
   ``fae share set --private`` to keep it to yourself, or
   ``fae share set <group>`` to share it. See :doc:`../user_guide/sharing`.
2. **Approve and build the plugins** before ingesting. Plugins are committed,
   but your approval of them and their Python environments are kept in your
   global state directory, so ``ingest`` skips every plugin in a fresh clone.
   Review and approve them with ``fae plugin trust --all``, then build their
   environments with ``fae plugin install`` and no argument. See
   :doc:`../user_guide/custom_plugins`.
3. **Rebuild the caches** if you want them: ``fae cache build``.

.. _global-state:

Global State (``~/.fae-global/``)
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Each user has one global state directory, outside any repository. It holds:
the daemon's lock and log, the list of repositories the user has registered,
and the user's own settings file. It is ``~/.fae-global``, or
``$FAE_GLOBAL_STATE_ROOT/.fae-global`` when that variable is set; the daemon
and the CLI must use the same location.

.. code-block:: text

   ~/.fae-global/
   ├── fae_daemon_<host>.lock         # Daemon lock; also records the daemon's pid, version and heartbeat
   ├── logs/
   │   └── fae_daemon_<host>.log      # Daemon log, rotated at 10 MiB, keeping two old copies (.1, .2)
   ├── config.json                    # Your settings (optional; see Settings)
   ├── repositories.json              # Repositories this user has registered (fae init)
   ├── .repositories.json.lock        # Lock guarding concurrent writes to repositories.json
   ├── plugin_trust.json              # The plugins you trust, by content hash ($FAE_PLUGIN_TRUST_FILE)
   ├── .plugin_trust.json.lock        # Lock guarding concurrent writes to plugin_trust.json
   └── plugins/                       # Plugin store ($FAE_PLUGIN_STORE)
       ├── src/<hash>/                # Read-only private copy of each trusted plugin; ingest runs this
       ├── env/<key>/                 # Python environments, shared by plugins with identical requirements
       ├── stat/                      # FAE's internal bookkeeping for the store
       └── tmp/                       # Work area for installs

The lock and log are named by host, so one home directory shared across
several login nodes holds a separate daemon lock and log for each node.

.. _daemon-files:

Daemon Files
~~~~~~~~~~~~

The daemon keeps its files in the global state directory, named after the
machine:

* ``fae_daemon_<host>.lock``: held while the daemon runs; also records its
  process ID, version and a heartbeat.
* ``logs/fae_daemon_<host>.log``: its log, rotated at 10 MiB, keeping two old
  copies. Moves it followed, and moves it could not, are recorded here.

In each repository it watches, it writes ``.fae/watch_token.<host>.<uid>``,
which identifies the daemon watching it. Git ignores it. See
:doc:`../user_guide/daemon`.

The directory is private to its user:

* FAE creates it with mode ``0700``, whatever the umask.
* FAE refuses to use it if it is owned by another user, or if it is writable
  by the group or by others. A directory that is only readable by others
  (for example ``0755``) is accepted.

Do not point several users at the same ``FAE_GLOBAL_STATE_ROOT``; each user
needs their own.

Metadata File Format
--------------------

Each tracked file has two JSON documents, stored in different shards under
the same UUID.

**The user document** holds exactly what users and ingest plugins set, and
nothing else. It is always a JSON object, and it is the only document ``find``
searches. ``fae <path> get`` prints it:

.. code-block:: console

   $ fae data.csv set 'author="Jane Doe"'
   $ fae data.csv set 'experiment.name="thermal_analysis"'
   $ fae data.csv set 'experiment.temperature=450.0'
   $ fae data.csv set 'tags=["simulation","validated"]'
   $ fae data.csv get
   {
       "author": "Jane Doe",
       "experiment": {
           "name": "thermal_analysis",
           "temperature": 450.0
       },
       "tags": [
           "simulation",
           "validated"
       ]
   }

**The FAE record** is written by FAE itself: the file's identity and the
fingerprint used to recognise it after a move. Users never set it, and
``find`` does not search it. ``fae <path> get --all`` prints it before the
user document:

.. code-block:: console

   $ fae data.csv get --all
   [
       {
           "uuid": "<uuid>",
           "hash": "<hash>",
           "hash_algo": "file-blake3-content-v1",
           "posix_type": "file",
           "modified": <mtime_ns>,
           "inode": <inode>,
           "device": <device>,
           "birth_time_ns": <birth_time_ns>
       },
       {
           "author": "Jane Doe",
           ...
       }
   ]

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Field
     - Meaning
   * - ``uuid``
     - FAE's identifier for this path; the mapping links the path to it
   * - ``hash`` / ``hash_algo``
     - Content fingerprint and the algorithm that produced it (BLAKE3 over
       file contents; for directories, over the names of direct children)
   * - ``posix_type``
     - ``file`` or ``directory``
   * - ``modified``
     - File mtime in nanoseconds when the hash was last computed
   * - ``inode`` / ``device``
     - Used to recognise renames on the same filesystem
   * - ``birth_time_ns``
     - File creation time in nanoseconds, where the filesystem records it;
       checked with the inode so that a reused inode is not taken for the
       same file
   * - ``ingest``
     - Present after ingest: one ``"<plugin> <version>"`` entry for each
       plugin that wrote keys in the user document (details in
       ``.fae/ingest/registry.json``)

On disk, each shard entry wraps its document with a generation counter that
FAE uses to detect concurrent writes:

.. code-block:: json

   {
       "<uuid>": {
           "v": 4,
           "record": {"author": "Jane Doe", "...": "..."}
       }
   }
