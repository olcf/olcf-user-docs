Core Concepts
=============

The ideas FAE is built on: metadata kept beside your data rather than inside
it, how files are tracked, and how the repository, daemon, queries and
plugins fit together.

Background on the project and its goals: :doc:`about`. The commands:
:doc:`../api/cli_reference`.

Decoupled Metadata
------------------

Traditional metadata tools (ExifTool, eyeD3, kid3-cli) embed metadata within files. FAE stores metadata separately in a ``.fae`` directory alongside your data.

**Why decouple metadata from files?**

- **Format agnostic**: Works with any file format, including custom scientific codes with no metadata support
- **Domain agnostic**: No assumptions about scientific discipline or metadata schema
- **Fast queries**: Metadata can be searched without reading large data files
- **Scalable**: At petabyte scale, scanning embedded metadata becomes untenable
- **Versionable**: Metadata can be tracked in git separately from large data files
- **Transparent**: All metadata is stored as human-readable JSON—no special tooling required to inspect or parse

**Tradeoffs to understand:**

- Metadata does not travel with files automatically when copied outside a FAE repository
- Orphaned metadata can occur if files are moved while the daemon isn't running, or moved outside the repository (detected by ``fae status``)

Repository Structure
--------------------

FAE keeps state in two places: a ``.fae`` directory in each repository, and a global state directory for each user.

**Local Repository** (``.fae/``)

Created by ``fae init`` at the top of each directory tree where you want to track metadata. It holds:

- The **mapping** from each tracked path to the internal UUID its metadata is stored under
- The **metadata** itself, in two stores: your documents, and FAE's own record of each file (content hash, inode, modification time, which plugins ingested it). Both stores, like the mapping, are *sharded*: each JSON file holds the entries of many tracked files, so the number of files under ``.fae`` grows far more slowly than the number of files tracked.
- **Caches** that speed up tab completion and ``find``. They are derived from the metadata and can be rebuilt at any time.
- **Installed plugins**, each with its own virtual environment
- **Repository settings**: ``config.json``, which is shared with everyone who uses the repository, and ``local.json``, which stays with this copy

``fae init`` also writes a ``.gitignore`` that excludes everything machine-local or derived, so the ``.fae`` directory can be versioned with git; see :ref:`versioning-with-git`.

**Global State** (``~/.fae-global/``)

Each user has one global state directory, outside any repository. FAE refuses to use one that belongs to another user or that other users can write to. It holds:

- ``repositories.json``: every repository you have run ``fae init`` on. These are the repositories your daemon watches. FAE also uses it to find nested repositories (see :doc:`subrepos`).
- ``config.json``: your user settings (see :doc:`../api/configuration`)
- The daemon's lock file and log, named after the machine they belong to, once a daemon has run

Set ``FAE_GLOBAL_STATE_ROOT`` to keep it somewhere other than your home directory.

.. important::

   **Working in a repository someone else created.** The list of repositories
   is per user, so a shared ``.fae`` that a colleague created is not on yours.
   Run ``fae init`` once in the repository's root:

   .. code-block:: console

      $ cd /project/phoenix
      $ fae init

   On an existing ``.fae``, ``fae init`` changes no metadata and keeps the
   repository's sharing policy; it only adds the repository to your list.
   Until you do, ``set``, ``get`` and ``find`` still work, but your daemon
   does not watch the repository: files you move, rename or delete there keep
   their metadata at the old path, and the hashes of files you edit are not
   updated. ``fae status`` shows whether the daemon is watching it, and
   ``fae status --rehash`` brings the hashes of files edited in the meantime
   up to date. See :doc:`sharing`.

Both tiers use human-readable formats (JSON, plain text) that can be inspected without FAE tooling. Change metadata only through ``fae`` commands, though: editing a shard by hand bypasses FAE's locking and can affect every entry in that shard.

→ See :doc:`../api/configuration` for the complete directory layout and file formats.

File Identification and Tracking
--------------------------------

FAE associates metadata with files using UUIDs stored in the mapping. How files are identified depends on context:

**For stationary files**: Identification is based on relative path within the FAE repository.

**For moved files**: The background daemon, when it is running, recognises the file at its new path by inode, content hash or name. See :ref:`move-matching` for the full rules.

**When files are modified**: Changing a file's contents does not affect its metadata association. The daemon, if it is running, updates the content hash FAE stores for the file.

.. note::

   The stored content hash is kept up to date only by a running daemon. If a file is changed while no daemon is watching the repository, its stored hash keeps describing the old contents; ``fae <path> set``, ``ingest`` and a plain ``fae status`` do not refresh it. The hash is how a moved file is recognised, by the daemon and by ``fae status`` when it suggests where an orphaned file may have moved ("identical content"), so a stale hash can make a move go unrecognised.

   To bring every hash up to date, run:

   .. include:: ../api/snippets/mv/test_28_1.rst

   ``--rehash`` reads every tracked file on disk in full, so it takes as long as reading all of your data. It updates only FAE's own records; your metadata is never changed. See :doc:`status`.

Background Daemon
-----------------

The background daemon is optional. FAE's core features (setting, viewing, editing, removing, searching, and ingesting metadata) work without it. When it is running, it watches your repositories, carries a file's metadata along when the file is moved with an ordinary ``mv``, and keeps stored content hashes current.

``fae setup`` starts the daemon, and FAE commands start it when it is not running, unless the ``daemon.autostart`` setting is turned off. Use ``fae status`` to detect orphaned metadata and check daemon health (``fae daemon status`` gives more detail).

→ See :doc:`daemon` for how the daemon works, how it is started, and how to turn it off.

Concurrency
-----------

FAE coordinates access to the ``.fae`` directory with advisory ``flock(2)`` locks on ``.lock`` files kept beside the files they protect. Every ``fae`` command and the daemon take these locks, so several FAE processes can work on the same repository at once. A program that writes to ``.fae`` without going through ``fae`` does not take them, and can conflict with FAE.

Whether ``flock`` locks are honoured across machines depends on the filesystem and how it is mounted. On a Lustre mount with ``localflock``, or an NFS mount with ``nolock``, they are not, and writers on different nodes can lose each other's changes; see :ref:`locking-across-nodes`.

Metadata Queries
----------------

FAE supports complex queries over metadata using a jq like syntax:

.. code-block:: console

   $ fae . -r find 'model.convergence < 1.0e-4 and scf.method == "b3lyp"'

**Query features:**

- Dot and bracket notation for nested keys (``model.parameters.basis``, ``runs[0].status``); the leading dot is optional
- ``[]`` to match when any element of a list satisfies a condition (``runs[].status == "failed"``)
- Comparison operators: ``==``, ``!=``, ``<``, ``<=``, ``>``, ``>=``
- Logical operators ``and`` and ``or``; there is no ``not`` operator yet (see :doc:`../api/find/index`)
- Parentheses for grouping
- Named bindings, which tie several conditions to the same list element: ``people[p].age > 30 and people[p].role == "PI"`` matches only when one person satisfies both

**Key caching**: FAE records the metadata keys you use, enabling tab completion. Consistent key naming improves both discoverability and query effectiveness.

**Offline search**: ``find`` reads only the ``.fae`` directory, never the data files, so it works even when the data files are not on the local filesystem. This enables a workflow where users download only the ``.fae`` repository from a large published dataset, query it locally to identify files of interest, and selectively download only what they need.

.. note::

   Because ``find`` never checks the data files, it prints every path whose metadata matches, including paths whose files are not on disk. If you need only files that exist, check the results before using them; ``fae status`` lists tracked files that are missing.

Plugin Architecture
-------------------

FAE supports modular plugins for domain-specific metadata extraction. Plugins are installed per repository, in ``.fae/plugins/ingest/<name>/``. A plugin is a program that reads a file and returns metadata as JSON, so the architecture can support many kinds of extraction, for example:

- Parsing parameters from domain-specific file formats, such as simulation input decks
- Recording the context a file was produced in
- Classifying files, potentially with machine-learning models

.. code-block:: console

   $ fae plugin install <path-to-plugin>
   $ fae *.nw -r ingest

Each plugin runs in a Python environment built from the plugin's ``requirements.txt`` and kept in your global state directory, not in the repository. Its ``plugin.json`` manifest names the plugin, its version, the metadata keys it provides, and the files it handles. A plugin runs only once you have approved its exact content: installing it approves it, and a plugin someone else installed must be reviewed with ``fae plugin trust`` first.

Global plugin installation is not currently supported—each repository maintains its own plugin set.

→ See :doc:`custom_plugins` for how plugins are structured and how to write one.

Integration With Constellation
------------------------------

FAE complements *Constellation*, the OLCF data publishing platform. Constellation publishes and describes datasets as a whole. A dataset published there can include its ``.fae`` directory, and anyone who downloads that directory can search the metadata of the individual files with ``fae <path> find``, in the terms of the dataset's own scientific domain, before downloading the data itself.

→ See :doc:`publishing` for publishing a dataset with its metadata and searching a downloaded one, and :doc:`about` for how FAE and Constellation fit together.

See Also
--------

* :doc:`about`: the project and its goals
* :doc:`architecture`: the design decisions behind these concepts, and what
  FAE guarantees
* :doc:`basic_usage`: the metadata commands in use
* :doc:`../api/configuration`: the complete directory layout and file formats
