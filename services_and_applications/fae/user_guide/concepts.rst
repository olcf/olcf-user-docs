Core Concepts
=============

Before using FAE in depth, it helps to understand the basic model it is built
on. This section explains how FAE stores and tracks metadata, how repository
state is organized, what the daemon is responsible for, and how querying and
plugins support common workflows.

Background on the project and its goals: :doc:`about`. The commands:
:doc:`../api/cli_reference`.

Decoupled Metadata
------------------

Traditional approaches embed metadata within files: as attributes in
self-describing formats such as HDF5, netCDF, and FITS (written with tools like
h5py, NCO, or Astropy), or as tags written by format-specific editors such as
ExifTool. FAE stores metadata separately in a .fae directory alongside your
data.

**Why decouple metadata from files?**

- **Format agnostic**: Works with any file format, including custom scientific codes with no metadata support
- **Domain agnostic**: No assumptions about scientific discipline or metadata schema
- **Fast queries**: Metadata can be searched without reading large data files
- **Scalable**: At petabyte scale, scanning embedded metadata becomes untenable
- **Versionable**: Metadata can be tracked in git separately from large data files
- **Transparent**: All metadata is stored as human-readable JSON—no special tooling required to inspect or parse

**Tradeoffs to understand:**

- Metadata belongs to a path, not to file contents. A copy, even within the
  repository, starts with no metadata, and a file written over a tracked path,
  such as rerun output with the same name, keeps the old file's metadata
  without warning
- Metadata does not travel with files copied outside a FAE repository unless
  the .fae directory goes with them
- Orphaned metadata can occur if files are moved on a machine where your daemon
  isn't running, or moved outside the repository (detected by ``fae status``)
- find searches only stored metadata, so it can return paths of files that have
  been deleted or were never downloaded
- Safe concurrent writes from several nodes require a filesystem whose locks
  work across nodes (see Locking Across Nodes)
- Sharing a repository gives the whole group read and write access to all of
  its metadata, including file paths and content hashes

Repository Structure
--------------------

FAE keeps state in two places: a ``.fae`` directory in each repository, and a
global state directory for each user.

**Local Repository** (``.fae/``)

Created by ``fae init`` at the top of each directory tree where you want to track metadata. It holds:

- The **mapping**, which is how FAE finds a file's metadata. It records each
  tracked file's path and the internal ID its metadata is saved under, so
  FAE can translate ``data/run1.h5`` to that file's metadata.
- **Your metadata**: the keys and values you set, and those extracted by
  plugins.
- **FAE's records** of each tracked file: its content hash, inode,
  modification time, and which plugins ingested it. FAE uses these to
  recognize a file after it moves, and you never edit them directly.
- **Caches** that speed up tab completion and ``find``. They are derived from
  the metadata and can be rebuilt at any time.
- **Installed plugins**: the plugin code, kept in ``.fae/plugins/``. Each
  user's Python environments are built from it and kept in users own global
  state directory, not in the .fae directory (see :doc:`custom_plugins`).
- **Repository settings**: ``config.json``, which is shared with everyone who
  uses the repository, and ``local.json``, which stays with this copy

``fae init`` also writes a ``.gitignore`` that excludes everything
machine-local or derived, so the ``.fae`` directory can be versioned with git;
see :ref:`versioning-with-git`.

**Global State** (``~/.fae-global/``)

``~/.fae-global`` belongs to you alone. It is "global" only in the sense that
it applies across all of your repositories, not across users: every user has
their own, and FAE refuses to use one that belongs to another user or that
other users can write to. It lives outside any repository and holds:

- ``repositories.json``: every repository you have run ``fae init`` on. These are the repositories your daemon watches. FAE also uses it to find nested repositories (see :doc:`subrepos`).
- ``config.json``: your user settings (see :doc:`../api/configuration`)
- The daemon's lock file and log, named after the machine they belong to, once a daemon has run
- ``plugins/``: your Python environment for each installed plugin
  (``FAE_PLUGIN_STORE`` moves it)
- ``plugin_trust.json``: which plugin content you have approved

Set ``FAE_GLOBAL_STATE_ROOT`` to keep it somewhere other than your home directory.

.. important::

   **Run fae init in any repository someone else created.** Until you do,
   your daemon does not watch it, so files you move or rename there lose
   their metadata, which stays behind at the old path. ``set``, ``get``
   and ``find`` keep working, so nothing warns you this is happening.

   Run ``fae init`` once in the repository's root:

   .. code-block:: console

      $ cd /project/phoenix
      $ fae init

   On an existing repository this changes no metadata and keeps its sharing
   policy. It only adds the repository to your own list of repositories,
   which is what your daemon watches. Each user has their own list, so a
   colleague creating the repository does not add it to yours.

   If you have already worked there without it, ``fae status`` shows any
   orphaned metadata and whether the daemon is watching the repository, and
   ``fae status --rehash`` updates the stored hashes of files you edited in
   the meantime. See :doc:`sharing`.

Both ``~/.fae-global`` and each repository's ``.fae`` directory are stored as
human-readable files (JSON and plain text), so you can inspect them without
FAE. Change metadata only through ``fae`` commands. Editing the JSON files by
hand bypasses FAE's locking, and because each file holds the entries for many
tracked files, one mistake can make the metadata of all of them unreadable.

→ See :doc:`../api/configuration` for the complete directory layout and file formats.

File and Directory Identification and Tracking
----------------------------------------------

FAE associates metadata with files and directories using UUIDs stored in the
mapping. A directory can carry its own metadata, just as a file can, and is
tracked the same way. How files and directories are identified depends on
context:

**For stationary files and directories:** Identification is based on relative
path within the FAE repository.

**For moved files and directories:** The background daemon, when it is
running, recognises an item at its new path and carries its metadata across,
including the metadata of everything inside a moved directory. See
:ref:`how-moves-are-matched` for the rules.

**When files are modified:** Editing a file never breaks its metadata.
Metadata is looked up by path, so ``fae <path>`` returns the same metadata
after an edit as before, with or without a daemon. Only FAE's stored
fingerprint of the file (its content hash and modification time) can go out of
date, and only a running daemon keeps it current.

That matters only if the file is later moved without a daemon watching, when
FAE may not recognise the move. See :ref:`how-moves-are-matched` and
:ref:`metadata-did-not-follow` (the troubleshooting entry), and run
``fae status --rehash`` to refresh every fingerprint (it reads all of your
data and never changes your metadata).

Background Daemon
-----------------

The background daemon is optional. FAE's core features (setting, viewing, editing, removing, searching, and ingesting metadata) work without it. When it is running, it watches your repositories, carries a file's metadata along when the file is moved with an ordinary ``mv``, and keeps stored content hashes current.

``fae setup`` starts the daemon, and FAE commands start it when it is not running, unless the ``daemon.autostart`` setting is turned off. Use ``fae status`` to detect orphaned metadata and check daemon health (``fae daemon status`` gives more detail).

→ See :doc:`daemon` for how the daemon works, how it is started, and how to turn it off.

Concurrency
-----------

FAE is designed so that multiple fae commands, and the daemon, can safely use
the same repository at the same time. In normal use, this means you can run FAE
commands without worrying that they will interfere with each other.

Problems can happen if some other program writes directly to the .fae directory
instead of going through fae, because FAE cannot coordinate with tools that
bypass it.

If your repository is on a shared filesystem, protection may also depend on how
that filesystem is configured. On some mounts, such as Lustre with localflock
or NFS with nolock, coordination does not work reliably across different
machines. In that case, changes made from different nodes can overwrite each
other. See :ref:`locking-across-nodes`.

Metadata Queries
----------------

FAE supports queries over metadata using a syntax modelled on jq paths:

.. code-block:: console

   $ fae . -r find 'model.convergence < 1.0e-4 and scf.method == "b3lyp"'

A query is a condition on a file's metadata, and ``find`` prints every file
that satisfies it, once. If you know jq or Python, the path notation and
comparisons will look familiar, but FAE is a smaller language and does not
copy jq or Python everywhere. The differences are listed under
:ref:`query-differences` below.

**Query features:**

- Dot and bracket notation for nested keys (``model.parameters.basis``,
  ``runs[0].status``); the leading dot is optional. Negative indexes count
  from the end (``runs[-1].status``) and slices are supported (``runs[1:3]``).
- A bare key tests that the key exists (``temperature``), with no comparison
  needed.
- ``[]`` to match when any element of a list satisfies a condition (``runs[].status == "failed"``)
- Comparison operators: ``==``, ``!=``, ``<``, ``<=``, ``>``, ``>=``
- Logical operators ``and`` and ``or``; there is no ``not`` operator yet (see :doc:`../api/find/index`)
- Parentheses for grouping
- Named bindings, which tie several conditions to the same list element:
  ``people[p].age > 30 and people[p].role == "PI"`` matches only when one
  person satisfies both. With plain ``[]``, each condition may be satisfied by
  a different person.

.. _query-differences:

Where FAE Differs From jq and Python
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

- **Arrays are never entered implicitly.** A plain path steps through objects
  only, so ``a.b`` does not match ``{"a": [{"b": 1}]}``. Write ``a[].b`` to
  look at every element or ``a[0].b`` to pick one. jq and Python raise an
  error here; FAE reports no match.
- **Missing data is not an error.** A missing key, an out-of-range index or a
  key on a non-object is simply "no match", where Python raises an exception.
- **Comparisons do not cross types.** ``<`` and ``>`` compare numbers only
  with numbers, so a string value never satisfies ``> 10`` (jq would order a
  string above every number).
- **A file matches once.** ``find`` returns each path once however many list
  elements satisfy the query, so you never need jq's ``select(any(...))`` to
  avoid duplicates.
- **Queries select files, not values.** There are no pipes, arithmetic or
  functions. Use ``fae <path> get`` to read values.
- **Quote your query.** ``<`` and ``>`` are shell redirects, and ``[]``, ``*``
  and ``()`` have shell meanings too; wrap the query in single quotes.

**Key caching**: FAE records the metadata keys you use, enabling tab completion. Consistent key naming improves both discoverability and query effectiveness.

**Offline search**: ``find`` reads only the ``.fae`` directory, never the data files, so it works even when the data files are not on the local filesystem. This enables a workflow where users download only the ``.fae`` repository from a large published dataset, query it locally to identify files of interest, and selectively download only what they need.

.k note::

   Because ``find`` never checks the data files, it prints every path whose metadata matches, including paths whose files are not on disk. If you need only files that exist, check the results before using them; ``fae status`` lists tracked files that are missing.

Plugin Architecture
-------------------

**Why plugins exist.** Scientific data files often contain metadata that is
useful for searching. It may be embedded in the file format itself, or
recorded in the input script that produced the file, such as a simulation
input deck. These files usually follow a standardised format, so the values
can be read reliably, but extracting them and entering them manually with
``fae <path> set`` is tedious and error-prone across large collections of
files. The plugin system automates this extraction. A plugin knows how to
read one kind of file and returns its contents as metadata. Each plugin
declares which files and directories it handles, by file name, extension, or
the names of the files directly inside a directory, so that ``ingest`` can
select the appropriate plugin for each file.

.. code-block:: console

   $ fae plugin install <path-to-plugin>
   $ fae *.nw -r ingest

**Why plugins are modular and local to the repository.** Each repository
carries its own set of plugins, and no plugin is installed globally. This
design supports scientific reproducibility. The code that produced a
repository's metadata travels with the repository, so anyone who uses it can
inspect how each value was extracted, and FAE records which plugin and
version wrote each key. A plugin is a program that reads a file and prints
metadata as JSON, so the same architecture supports many kinds of extraction,
for example:

- Parsing parameters from domain-specific file formats, such as simulation
  input decks
- Recording the context in which a file was produced

**How plugins are run.** A plugin never runs inside FAE's own process.
``ingest`` starts each plugin as a separate process that receives a file path
and returns JSON, and it runs many of these at once, so a large collection of
files is processed in parallel. A plugin therefore needs no knowledge of FAE
or of concurrency: it reads one file and prints its result.

Because a plugin is code that runs with the permissions of the user who runs
it, each user must approve a plugin before it runs for them.

→ See :doc:`custom_plugins` for installing, trusting and using plugins and
for writing one, including how many plugins run at once, and :doc:`hpc` for
setting the CPU budget in batch jobs.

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
