Plugins
=======

Scientific data files often contain metadata that is useful for searching. It
may be embedded in the file format itself, such as in an HDF5 or NetCDF file,
or recorded in the input script that produced the file, such as a simulation
input deck. These files usually follow a standard format, so the values can
be read reliably, but copying them out and entering them with
``fae <path> set`` is tedious and error-prone across many files.

A plugin does this for you. It is a small program that knows how to read one
kind of file and returns what it finds as metadata. ``fae <path> ingest``
finds the installed plugin that handles a file, runs it, and stores what it
returns as the file's metadata, alongside anything you set by hand.

Full syntax and options: :doc:`../api/plugin/index` and
:doc:`../api/ingest/index`.

.. Examples on this page not taken from a test are verified by hand against the release these docs describe; pending
   test-suite snippets. Hand-written
   paths are shown as /path/to/project.

Your First Plugin
-----------------

The simplest possible plugin stores ``{"hello": "world"}`` as the metadata of
every file it is run on. It reads nothing from the file, but it shows every
step of creating, installing and using a plugin. A plugin is a directory
containing two files. Create it beside your data repository:

.. code-block:: text

   hello/
   ├── plugin.json
   └── bin/
       └── plugin.py

``plugin.json`` says what the plugin is called, which metadata key it writes,
and which files it handles:

.. code-block:: json

   {
     "name": "hello",
     "version": "0.1.0",
     "provides": ["hello"],
     "file_rules": {"supported_extensions": ["*"]}
   }

``"*"`` means any file, whatever its extension. ``provides`` lists the
top-level keys the plugin is allowed to write.

``bin/plugin.py`` is the program. FAE runs it with the path of each file and
stores whatever JSON it prints. This one ignores the path:

.. code-block:: python

   print('{"hello": "world"}')

From inside an initialized repository, install the plugin and ingest a file:

.. code-block:: console

   $ fae plugin install ../hello
   hello: unverifiable: plugin.json declares no remote
   Installed plugin hello   0.1.0

   $ fae a.txt ingest
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   Files and Directories Ingested:
   - /path/to/project/a.txt using hello plugin

   $ fae a.txt get
   {
       "hello": "world"
   }

Run ``fae . -r ingest`` to ingest every file under the current directory,
and search the result like any other metadata:

.. code-block:: console

   $ fae . -r find 'hello == "world"'
   a.txt
   b.csv

Installing a plugin also approves it for you to run (see `Trusting Plugins`_),
and ``fae plugin ls`` shows what is installed. A plugin with no dependencies
needs no ``requirements.txt``. A real plugin reads the file at the path it is
given, as the example in `Writing a Plugin`_ does.

How Plugins Work
----------------

* **Plugins are installed per repository**: each repository has its own set,
  and a nested repository does not use its parent's (see :doc:`subrepos`).
* **Each user approves a plugin before it runs** for them, and the approval
  is tied to the plugin's exact content (see `Trusting Plugins`_).
* **Each user has their own Python environment** for each plugin, built from
  its ``requirements.txt`` (see `Each Plugin's Python Environment`_).
* **Ingest owns the keys a plugin writes**, and re-ingesting replaces them
  (see `How Ingest Stores Metadata`_).

Installing and Listing Plugins
------------------------------

Install a plugin from inside the repository that will use it. Here the
NWChem plugin is installed from a directory beside the repository.

.. include:: ../api/snippets/plugin_ingest/test_19_5.rst

``fae plugin install`` accepts:

* a plugin directory (the one holding ``plugin.json``);
* a ``.zip`` or ``.tar.gz`` archive of one;
* an ``http://`` or ``https://`` URL of such an archive.

A plain ``.tar`` or ``.tgz`` file and git URLs are not accepted. Anything
that is not one of these, including a path that does not exist, is refused
with the list of what is:

.. include:: ../api/snippets/plugin_ingest/test_1_14.rst

A directory without a ``plugin.json`` is refused too:

.. include:: ../api/snippets/plugin_ingest/test_1_13.rst

The plugin is copied into ``.fae/plugins/ingest/<name>/``, under the name in
its ``plugin.json``. The line ``unverifiable: plugin.json declares no
remote`` means the plugin does not say where it was published, so FAE cannot
check the copy against its source; see `Trusting Plugins`_.

Installing a plugin that is already installed, at the same or an older
version, asks before overwriting it. Without a terminal to ask at, nothing is
installed; ``--yes`` answers yes:

.. code-block:: console

   $ fae plugin install ../src/linecount
   Plugin linecount is already installed.
   Overwrite the installed plugin and rebuild its environment? [y/N] Installation cancelled.

A newer version installs without asking.

List what is installed:

.. include:: ../api/snippets/plugin_ingest/test_19_6.rst

``environment`` says whether the plugin's Python environment is built and
usable; ``trust`` and the hash are explained below.

``fae plugin`` has three subcommands: ``ls``, ``install`` and ``trust`` (see
:doc:`../api/plugin/index`). There is no command to remove a plugin.

Each Plugin's Python Environment
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Installing a plugin builds a private Python environment for it from its
``requirements.txt``. The environment is **yours, not the repository's**: it
is kept in your global state directory (``~/.fae-global/plugins/``, or
``$FAE_PLUGIN_STORE``), and plugins with identical requirements share one.
Building it needs network access only if ``requirements.txt`` lists packages
to download.

Because the environment is not part of the repository, it is missing for
anyone else who uses the repository, and in a fresh clone. They build it
with ``fae plugin install`` and no argument, which rebuilds the environment
of every installed plugin they trust.

Trusting Plugins
----------------

A plugin is a program, and ingest runs it as you, with your permissions. So
FAE runs a plugin only when **you** have approved its exact content. Approval
is:

* **per user.** It is recorded in your global state directory
  (``~/.fae-global/plugin_trust.json``), not in the repository.
* **tied to the plugin's content**, by a hash of every file in it, not to its
  name or version. If any file in the plugin changes, it is no longer
  trusted, even if its version number did not change.

``fae plugin install`` trusts what it installs. ``fae plugin ls`` shows each
plugin's state for you: ``trusted``, ``untrusted`` (someone else installed it)
or ``changed`` (its files changed since you approved it); see
:ref:`plugin-trust-states`.

**When a plugin is not trusted, ingest skips the files it would handle**
(see `Ingest Skips Files: Plugin Not Trusted`_).

``fae plugin trust NAME`` shows what you are approving: where the plugin is,
every file in it with its size, exactly what pip will install, and, if you
approved an earlier version, which files changed. At a terminal it then asks
``Trust linecount 0.1.0 (<hash>) on your account? [y/N]``; the default
is no. Without a terminal it shows the same review and refuses, so that
nothing is approved by accident; add ``--yes`` to approve:

.. code-block:: console

   $ fae plugin trust linecount --yes
   linecount 0.1.0   (not trusted on your account)
     content    blake3:<hash>
     location   /path/to/project/.fae/plugins/ingest/linecount
     files      3, 630 bytes
       431  bin/plugin.py
       199  plugin.json
         0  requirements.txt
     requirements.txt   what pip will install, in full:
       | (empty)
     SOURCE     none declared in plugin.json
     unverifiable: plugin.json declares no remote
     A match proves only that this copy is what that URL serves; it is worth what you know of the URL.
   Trusted linecount 0.1.0 (<hash>).
     Next, build its environment:  cd /path/to/project && fae plugin install

``fae plugin trust --all`` reviews every installed plugin at once.

.. important::

   **Using a plugin someone else installed** takes two steps, in this order:
   approve it, then build your environment for it.

   .. code-block:: console

      $ fae plugin trust linecount
      $ fae plugin install

   ``fae plugin install`` refuses to build an environment for a plugin you
   have not trusted.

   **Editing an installed plugin in place** changes its content, so it stops
   running for every user, you included, until each of them approves it
   again. Change a plugin by editing its source and installing it again with
   a new version.

``FAE_PLUGIN_TRUST=all`` runs every plugin without asking and without
recording an approval. It is meant for automated environments such as CI,
where the plugins are known; do not set it in an interactive shell.

Why Approval Must Be Explicit on a Shared System
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Bob may install a plugin in a shared repository, but that does not authorize
it to run as Sally. Running it gives the program Sally's filesystem and
network access, including access outside the shared project. A malicious
plugin could read her private files, modify data or send information away.
Dependencies installed while building its environment can also execute code.
Sally must review the source and requirements, run ``fae plugin trust NAME``,
then run ``fae plugin install`` to build her environment. Installation from a
source is itself an approval by the installing user; joining a repository
is not.

If Bob edits an installed plugin, its content hash changes and Sally's old
approval no longer authorizes it. Review the changes before approving again.
FAE executes a private copy of approved content, but approval does not sandbox
that code or prove it is safe.

Avoid world-writable plugin files and parent directories. An unrelated user
could edit the code or replace a file via a writable parent, turning Sally's
next review into approval of someone else's program. FAE requires
``--allow-world-writable`` in addition to approval or installation for such
paths. This override accepts the exposure; it does not secure the source.
Keep plugins in a directory controlled by trusted project members and limit
who can change them. ``FAE_PLUGIN_TRUST=all`` bypasses the individual review
that protects Sally in this scenario.

Ingesting Files
---------------

``ingest`` is the command that puts plugins to work. For each file you name, it
chooses an installed plugin that handles that file, runs the plugin on it, and
stores what the plugin returns as the file's metadata. It only works once a
plugin is installed and approved for you (see `Installing and Listing
Plugins`_ and `Trusting Plugins`_). You can ingest one file, several, or a
whole tree with ``-r``. The subsections below explain how FAE chooses the
plugin, how to choose one yourself, and how to preview the result.

.. code-block:: console

   $ fae run1.log ingest
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   Files and Directories Ingested:
   - /path/to/project/run1.log using linecount plugin

   $ fae . -r ingest
   2 files matched for ingestion; <n> parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - /path/to/project/run2.log using linecount plugin

   Up to date, nothing written: 1 file (linecount)

A file whose metadata the plugin reproduces exactly is left alone and counted
as **up to date**. The plugin still runs on it.

Matching Rules
^^^^^^^^^^^^^^

A plugin's ``plugin.json`` says which files and directories it handles. Files
are described under ``file_rules`` and directories under ``dir_rules``. Both
use the same optional lists:

.. list-table::
   :header-rows: 1
   :widths: 28 72

   * - Key
     - Meaning
   * - ``supported_extensions``
     - Handle files with these extensions. An extension includes its dot
       (``".xyz"``), and ``"*"`` means any file. Only the last extension
       counts, so ``archive.tar.gz`` has the extension ``.gz``.
   * - ``supported_filenames``
     - Handle files with exactly these names, such as ``"INCAR"``. Names are
       case-sensitive.
   * - ``unsupported_extensions``
     - Never handle files with these extensions, even if another rule would
       match.
   * - ``unsupported_filenames``
     - Never handle files with these names, even if another rule would match.
   * - ``contains``
     - ``dir_rules`` only. Handle a directory when every name listed is
       directly inside it. A name may be a file or a directory.

A directory claimed by ``dir_rules`` is processed as one unit, not file by
file. Here are some common rules.

Every file with one extension:

.. code-block:: json

   "file_rules": {"supported_extensions": [".xyz"]}

A file with a particular name, wherever it is:

.. code-block:: json

   "file_rules": {"supported_filenames": ["INCAR"]}

Every file except log files:

.. code-block:: json

   "file_rules": {
     "supported_extensions": ["*"],
     "unsupported_extensions": [".log"]
   }

A directory that holds particular files, whatever it is called:

.. code-block:: json

   "dir_rules": {"contains": ["INCAR", "POSCAR"]}

The more specific a rule is, the more weight it has: a ``contains`` match
beats an exact file name, which beats an extension, which beats ``"*"``. If a
directory satisfies the ``contains`` lists of several plugins, the plugin with
the longest list wins. If several plugins still match equally, the first by name
is used and ingest says so. See `Which Plugin Handles a File`_ for the order.
:ref:`plugin-configuration` describes every field in ``plugin.json``.

Which Plugin Handles a File
^^^^^^^^^^^^^^^^^^^^^^^^^^^

Each plugin's ``plugin.json`` says which files it handles (see
:ref:`plugin-configuration`). For each file, FAE:

#. leaves out any plugin that lists the file's name or extension as
   unsupported;
#. for a directory, prefers a plugin whose ``dir_rules`` list names that are
   all directly inside it;
#. prefers a plugin naming the file's exact name, then one naming its
   extension, then one that accepts any extension (``*``).

If more than one plugin is still left, the **first by name** is used, and
ingest says so:

.. include:: ../api/snippets/plugin_ingest/test_11_8.rst

.. warning::

   Installing another plugin that handles the same files can change which
   plugin ingest uses for them, including for files already ingested. Name
   the plugin with ``--use`` when it matters.

A file that no plugin handles is not ingested (see
`A File Is Not Ingested: No Plugin Handles It`_).

Choosing the Plugin: ``--use``
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``--use NAME`` runs the named plugin whatever the file is called. It can also
give a version requirement, in the form pip uses, such as
``--use 'fae_nwchem>=0.1'``. Only one version of a plugin can be installed in
a repository, so the requirement is a check, never a choice: if the installed
version does not satisfy it, nothing runs:

.. include:: ../api/snippets/plugin_ingest/test_2_7a.rst

Metadata From Another File: ``--from``
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``--from FILE`` runs the plugin on ``FILE`` and stores the result on the path
you name. This tags a file the plugin cannot read, such as a binary output,
with metadata from the input file that produced it:

.. code-block:: console

   $ fae output.nc ingest --from input.nw

The plugin is chosen by ``FILE``'s name, unless you add ``--use``. ``FILE``
itself gains no metadata. ``--from`` can be repeated; metadata from several
inputs is combined key by key, the later input winning.

Checking First: ``--dry-run``
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``--dry-run`` runs the plugins, writes nothing, and shows which keys would be
added, replaced, removed or left alone, and the document that would result
(``--json`` prints the same as JSON).

Writing a Plugin
----------------

This minimal plugin reads an XYZ coordinate file and reports the element
symbols it contains. It uses only Python's standard library. It assumes a
valid XYZ file: an atom count, a comment line, then one atom per line.

Create this directory beside your data repository:

.. code-block:: text

   atoms/
   ├── plugin.json
   └── bin/
       └── plugin.py

``plugin.json`` declares which files it handles and which top-level metadata
key it may write:

.. code-block:: json

   {
     "name": "atoms",
     "version": "0.1.0",
     "provides": ["atoms"],
     "description": "Lists element symbols in an XYZ coordinate file",
     "file_rules": {"supported_extensions": [".xyz"]}
   }

``bin/plugin.py`` reads the supplied path and prints JSON to standard output:

.. code-block:: python

   import json
   import sys

   def main(argv=None):
       argv = sys.argv if argv is None else argv
       with open(argv[1], encoding="utf-8") as source:
           count = int(source.readline())
           source.readline()  # XYZ comment
           symbols = [source.readline().split()[0] for _ in range(count)]
       print(json.dumps({"atoms": {"elements": sorted(set(symbols)),
                                   "count": count}}))
       return 0

   if __name__ == "__main__":
       sys.exit(main())

For ``water.xyz`` containing:

.. code-block:: text

   3
   water molecule
   O 0.000 0.000 0.000
   H 0.758 0.000 0.504
   H -0.758 0.000 0.504

running the program directly prints:

.. code-block:: console

   $ python3 ../atoms/bin/plugin.py water.xyz
   {"atoms": {"elements": ["H", "O"], "count": 3}}

From an initialized repository, install it, ingest the molecule, then read
the stored key:

.. code-block:: console

   $ fae plugin install ../atoms
   $ fae water.xyz ingest
   $ fae water.xyz get atoms
   {
       "elements": [
           "H",
           "O"
       ],
       "count": 3
   }

FAE captures the program's printed JSON, checks that it is an object and that
its top-level keys are declared in ``provides``, then stores those keys on
``water.xyz``. The plugin never opens ``.fae`` or calls a FAE API. It can be
tested independently because printing JSON is the interface. Keep debug
messages off standard output: extra text prevents JSON parsing. A failed
process does not contribute metadata. Re-ingesting replaces the keys this
plugin owns; manually set keys remain subject to the conflict rules below.

The Rules a Plugin Must Follow
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

* **It is a Python program at** ``bin/plugin.py``. FAE runs it with the
  plugin's own Python environment, as ``python bin/plugin.py <path>``; a
  shebang line or executable bit is ignored. ``fae plugin install`` does not
  check that ``bin/plugin.py`` exists, but ingest fails without it.
* **Its name** must be letters, digits and underscores, not starting with a
  digit: ``linecount`` or ``fae_nwchem``, not ``fae-nwchem``. The name is how
  ``--use`` and ``fae plugin ls`` refer to it.
* **It prints one JSON object.** A list or any other value is refused.
* **Every top-level key it prints must be listed in** ``provides``. A plugin
  that prints any other key is refused for that file, and nothing is stored:

  .. code-block:: text

     ERROR /path/to/project/a.txt (plugin stray): stray emitted extra, which it does not declare in 'provides'. Declared: stray.

  Putting everything under one key named after the plugin, as above, keeps
  ``provides`` to a single entry and keeps the plugin's keys from colliding
  with anyone else's.
* **It is given an absolute path.** It runs from a private copy of the plugin
  in your global state directory, with your current directory as its working
  directory. Open its own files relative to ``__file__``, never relative to
  the working directory.
* **Exit 0 on success.** On a non-zero exit, nothing it printed is stored, and
  what it wrote on standard error is shown in the error. On success, standard
  error is discarded.

Dependencies
^^^^^^^^^^^^

List the Python packages the plugin needs in ``requirements.txt``, in pip's
format:

.. code-block:: text

   numpy>=1.20
   h5py

They are installed into the plugin's environment when the plugin is
installed (see `Each plugin's Python environment`_), and shown in full to
anyone approving it.

Faster Start-Up: Warm Fork
^^^^^^^^^^^^^^^^^^^^^^^^^^

By default each file starts a new Python process (``execution mode:
one-shot``). A plugin that imports large libraries can instead ask to be
imported once and forked for each file:

.. code-block:: json

   "execution": {
     "runner": "python-fork-v1",
     "entrypoint": "bin/plugin.py:main",
     "preload_modules": ["numpy"]
   }

``main`` is then called with the same argument list, and its return value is
the exit status. Each forked process has no standard input, and the thread
settings of common numerical libraries (``OMP_NUM_THREADS``,
``OPENBLAS_NUM_THREADS``, ``MKL_NUM_THREADS`` and ``NUMEXPR_NUM_THREADS``)
default to ``1`` unless you set them. Writing ``main(argv)`` as in the
example above makes a plugin work either way.

How Many Plugins Run at Once
^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Ingest runs up to ``FAE_CONCURRENCY`` plugin processes at once (the
``concurrency`` setting; see :doc:`../api/configuration`). Each is told its
share in ``FAE_PLUGIN_WORKERS``, which is ``1`` for an ordinary plugin. On a
batch system, set ``FAE_CONCURRENCY`` to the number of CPUs the job reserved.

More
^^^^

``plugin.json`` can also claim whole directories, describe every file in a
directory in one run, declare parameters and input files (``--param`` and
``--input``), and say where the plugin is published. ``--plan`` routes files
to plugins with a TOML file instead of per-command options (see
:doc:`ingest_plans`). See
:ref:`plugin-configuration` for every field and :doc:`../api/ingest/index`
for these features.

Example: The NWChem Plugin
--------------------------

The NWChem plugin, ``fae_nwchem``, reads NWChem input decks (``.nw``) and
stores what it finds under the key ``nwchem``. :doc:`quickstart` walks
through installing and using it. Its metadata is searched under that key:

.. code-block:: console

   $ fae . -r find 'nwchem.method.scf.type == "RHF" and nwchem.geometry.num_atoms > 2'

A plugin that uses a machine-learning model works the same way: load the
model in ``main``, from a path relative to ``__file__``, classify the file,
and print the result under the plugin's key.

How Ingest Stores Metadata
--------------------------

A plugin's keys are stored at the **top level** of the file's document,
exactly as if you had set them by hand, and are searched the same way. Each
plugin declares the top-level keys it writes (its ``provides``), and FAE
records that it **owns** them.

**Re-ingesting replaces what the plugin owns, and keeps the rest.**

* Each key the plugin writes replaces the whole of that key's value; nothing
  is merged into it.
* A key the plugin wrote before and no longer writes is removed.
* Keys you set yourself, and keys other plugins own, are kept.

Changing a key a plugin owns is allowed, but ingest will put it back, and
``set``, ``rm`` and ``edit`` say so:

.. code-block:: console

   $ fae run1.log set 'linecount.lines=99'
   INFO 'linecount' was written by linecount 0.1.0; running ingest will replace your value.
   $ fae run1.log rm linecount
   INFO run1.log: no metadata left, no longer tracked
   INFO 'linecount' was written by linecount 0.1.0; running ingest will restore it.

**Ingest never silently overwrites a key it does not own.** If a key the
plugin writes already holds a value you set, or one another plugin wrote,
ingest stops for that file; ``--force`` replaces it (see
`Ingest Refuses to Replace a Key`_).

**A new major version of a plugin is refused** over metadata an older major
version wrote (``1.2.0`` to ``1.3.0`` is fine; ``1.x`` to ``2.0.0`` is not),
because its keys may mean something different. ``--upgrade`` replaces it:

.. include:: ../api/snippets/plugin_ingest/test_4_14.rst

.. warning::

   **Check the messages, not only the exit status.** Ingest exits with an
   error only when **no** file was ingested. If some files fail and others
   succeed, it reports each failure and exits ``0``.

Troubleshooting
---------------

Ingest Skips Files: Plugin Not Trusted
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

**When a plugin is not trusted, ingest skips the files it would handle.** At
a terminal, ingest first shows you the plugin and asks whether to trust it.
Without a terminal, as in a batch job, it skips them and says how to approve
it:

.. code-block:: console

   $ fae run2.log ingest
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   ERROR linecount 0.1.0 in /path/to/project is not trusted on your account (content <hash>) -- 1 target not ingested.
     Review and approve it with:  cd /path/to/project && fae plugin trust linecount
   ERROR nothing was ingested: all 1 file(s) failed.

A File Is Not Ingested: No Plugin Handles It
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

A file you name that no plugin handles is a warning, and nothing is
ingested. With ``-r``, such files are counted instead:

.. code-block:: console

   $ fae notes.md ingest
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   WARNING /path/to/project/notes.md: no ingest plugin in /path/to/project matches this file.
     Name one explicitly with --use <plugin>, or see `fae plugin ls`.

   $ fae . -r ingest
   ...
   Skipped, no plugin claims these extensions:
     .md              1 file

Ingest Refuses to Replace a Key
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

**Ingest never silently overwrites a key it does not own.** If a key the
plugin writes already holds a value you set, or one another plugin wrote,
ingest stops for that file. ``--force`` replaces it:

.. code-block:: console

   $ fae hand.log set 'linecount="mine"'
   $ fae hand.log ingest
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR /path/to/project/hand.log: 'linecount' was not written by linecount; ingesting would replace it.
     Re-run with --force to replace it.
   ERROR nothing was ingested: all 1 file(s) failed.

.. _plugin-limitations:

Limitations
-----------

* **No time or output limit.** A plugin that hangs makes ingest hang, and its
  output is held in memory.
* **No sandbox.** A plugin runs as you, with your environment, your files and
  your network access. Trust only plugins you have reviewed.
* **A broken plugin can stop a whole run.** A plugin with no
  ``bin/plugin.py`` installs without complaint, but ``fae . -r ingest`` then
  fails, including for files other plugins handle.
* **A file that does not exist is still passed to the plugin**, so the error
  you see is the plugin's own.
* **No global installation.** Plugins are installed per repository only,
  in ``.fae/plugins/ingest/<name>/``; a plugin cannot be installed once and
  shared across repositories.

See Also
--------

* :doc:`../api/plugin/index`: ``fae plugin`` syntax, options and trust states
* :doc:`../api/ingest/index`: ``ingest`` options, directory plugins, the CPU
  budget and plans
* :doc:`ingest_plans`: routing files to plugins with a plan
* :ref:`plugin-configuration`: every ``plugin.json`` field
* :doc:`quickstart`: installing and using the NWChem plugin
