Ingest Plans
============

In the previous chapter on plugins, you saw how FAE can automate the ingestion
of metadata from raw data files. It chooses a plugin for each file based on its
file extension, its name, or the contents of its directory. Ingest plans go
beyond that, for datasets that follow a standardized layout on the filesystem
and need more sophisticated patterns than a single plugin can match. Examples
are a published data package, a simulation's run directories, or a field
campaign's deliverables. Different parts of such a dataset need different
plugins and settings, and sometimes the metadata should be read from one file
and stored on another, such as a run's input file describing its output files.

An **ingest plan** is a TOML file in which each rule names the files or
directories to extract metadata from, the plugin to use, and the files or
directories to store the result on. A plan combines several plugins into a
single ingest that you can run again, and it lives in a file you can review,
commit and share.

A plan does not change what a plugin is. Each plugin still reads a file and
prints JSON, and ingest stores the result as usual. The plan only decides which
plugin receives which files and arguments.

Full syntax of ``--plan`` and the other ingest options:
:doc:`../api/ingest/index`. Writing the plugins a plan runs:
:doc:`custom_plugins`.

.. Every command output on this page is a test-suite snippet from the
   plugin_ingest suite (groups 9 to 18). The plan files shown are copied
   verbatim from the fixtures those tests write; the worked example is the
   plan test group 17 runs (plans/uas.toml).

Why Use a Plan
--------------

Without a plan, each plugin's ``plugin.json`` decides which files it reads
(see :doc:`custom_plugins`), and the metadata it extracts is stored on the
file it read. That works until the dataset needs more than one plugin:

* **Two plugins claim the same extension.** A dataset may contain both data
  tables and data dictionaries as ``.csv`` files, each needing a different
  plugin. Without a plan, the first plugin by name wins and ingest prints an
  ``INFO`` line suggesting ``--use``, which applies to one command at a time.
* **Some files must never be read.** For example, macOS ``._*`` resource
  files, scratch directories or archives.
* **A directory is one dataset.** A published package should be described
  once, as a whole, by a plugin that understands its layout. The plugins that
  claim the individual files inside it should not read them.
* **A plugin needs settings or extra files.** A plugin may need a parameter
  (which elevation model to use) or an input file (a geoid grid) that
  differs between datasets.
* **Metadata belongs on a different file.** The parameters that describe
  ``out/a.dat`` may be written in ``in/a.cfg``.

A plan states all of this once, in one file, and every
``fae ... ingest --plan FILE`` applies it the same way.

How a Plan Is Applied
---------------------

``fae <path>... [-r] ingest --plan FILE`` walks the paths you give, as an
ordinary ingest does, and asks the plan about each path:

1. **Every matching rule applies, in file order, and a later rule wins per
   key.** If rule 1 says ``plugins = ["fae_csv"]`` and a later rule that
   also matches says ``plugins = ["fae_essdive_dd"]``, the later rule's
   ``plugins`` is used. A key the later rule does not set keeps the earlier
   rule's value. Lists replace each other and are never merged.
2. **A path that no rule gives a plugin falls back to automatic selection**,
   exactly as without a plan. You only write rules for the paths you want to
   handle differently.
3. **A skipped path is not read**, and a skipped directory is not descended
   into.
4. **A claimed directory is read once, as a whole**, and nothing beneath it is
   offered to any other rule or plugin.

Before it reads any file, FAE checks the plan. It looks at:

* the TOML syntax and the plan ``version``;
* unknown keys;
* the plugin versions required in ``[plugins]``;
* every plugin a rule names;
* every parameter a rule gives.

If any check fails, ingest stops. It names the file, line and key at fault and
writes nothing (see `When a Plan Is Refused`_). A few problems can only be
found once a path is matched. Those are reported for that path alone.

``--plan`` cannot be combined with ``--use`` or ``--from``, because the plan
already decides which plugin runs on which files:

.. include:: ../api/snippets/plugin_ingest/test_18_6d.rst

Anatomy of a Plan File
----------------------

A plan file has four kinds of entries:

.. code-block:: toml

   version = 1                  # required: the plan format version

   [plugins]                    # optional: version requirements
   fae_essdive_dd = "~=0.1"

   [[rule]]                     # any number of rules, applied in order
   from    = "**/*.csv"
   plugins = ["fae_csv"]

   [[scope]]                    # optional: a directory layout ...
   directory = "runs/*/"
   contains  = ["run.info"]

   [[scope.rule]]               # ... with rules relative to it
   from    = "in/*.cfg"
   plugins = ["fae_cfg"]

``version``
   Required. The plan format version. FAE reads ``version = 1``, and a
   plan with any other version is refused with an error naming the version
   this FAE reads.

``[plugins]``
   Optional. A table of plugin names and version specifiers, such as
   ``fae_essdive_dd = "~=0.1"``. If an installed plugin does not satisfy its
   specifier, the whole plan is refused before anything is read, with an
   error naming the version that is installed. Use it to pin a plan to the
   plugin versions it was written for.

``[[rule]]``
   A rule says which paths to extract metadata **from**, which **plugins**
   to use, and optionally which path to add the metadata **to**. A plan may
   have any number of rules. They are applied in the order they appear.

``[[scope]]`` and ``[[scope.rule]]``
   A scope names directories with a known inner layout. Its
   ``[[scope.rule]]`` entries use patterns relative to each such directory,
   so you describe the layout once, wherever it occurs. See
   `Step 5: Describe a Repeated Layout with a Scope`_.

This example plan says four things. First, it was written for FAE plugin
format ``version = 1``, and it requires that the installed ``fae_essdive_dd``
plugin be version 0.1 or a later 0.x release. Without that version, ingest
stops before reading anything. Second, every ``.csv`` file anywhere in the
tree is read by the ``fae_csv`` plugin, and what the plugin returns is stored
on that same file. Third, any directory directly inside ``runs/`` that holds a
file named ``run.info`` is treated as a run directory. Fourth, inside each run
directory, every ``.cfg`` file in its ``in/`` subdirectory is read by the
``fae_cfg`` plugin, and the result is stored on that file. Files that none of
these rules mention, such as ``run.info`` itself, are handled by automatic
plugin selection, as they would be without a plan. This is a sketch showing
one entry of each kind. The walkthrough below builds a fuller plan one rule at
a time.

Rule Keys
^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 22 78

   * - Key
     - Meaning
   * - ``from``
     - Required. A glob pattern for the paths the rule applies to (see
       `Patterns`_). It may capture part of the path with ``<name>``.
   * - ``plugins``
     - The plugins that read each matching path. If you name two plugins,
       both run on the path and each writes its own keys.
   * - ``ingest``
     - ``ingest = false`` skips the matching paths. A skipped directory is
       not descended into.
   * - ``contains``
     - A list of names that must all exist directly inside a directory. A rule
       with ``contains`` applies only to directories that hold every name, and
       it **claims** each such directory (see
       `Step 4: Claim a Package by Its Contents`_).
   * - ``to``
     - The path the extracted metadata is added to, instead of the path it
       was read from. It may use the captures from ``from``.
   * - ``to_path_type``
     - What ``to`` is relative to (see `Path Bases`_). Required whenever
       ``to`` is written.
   * - ``many``
     - ``many = true`` lets several sources add to the same ``to`` target,
       merging their documents. Without it, several sources adding to one
       target is an error.
   * - ``with.<plugin>``
     - A table of parameter values for ``<plugin>``, which must be one of the
       rule's own ``plugins``.
   * - ``inputs.<plugin>``
     - A table of named input files for ``<plugin>``, which must be one of the
       rule's own ``plugins``. The paths may use the captures from ``from``.
   * - ``inputs_path_type``
     - What the ``inputs`` paths are relative to. Required whenever
       ``inputs`` is written, and refused without it.
   * - ``from_path_type``
     - What ``from`` is relative to. Defaults to ``relative_to_cwd``, or to
       ``relative_to_scope`` inside a scope.

Scope Keys
^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 22 78

   * - Key
     - Meaning
   * - ``directory``
     - A pattern for the directories that are scopes, such as ``runs/*/``.
   * - ``contains``
     - Optional. Names that must all exist directly inside the directory
       for it to be a scope.
   * - ``directory_path_type``
     - What ``directory`` is relative to. Defaults to ``relative_to_cwd``.
   * - ``[[scope.rule]]``
     - Rules with the same keys as ``[[rule]]``. Their patterns are relative
       to the scope directory by default.

Patterns
^^^^^^^^

``from`` and ``directory`` are `EditorConfig
<https://editorconfig.org/#wildcards>`_ globs:

* ``*`` matches within one path component and stops at ``/``.
* ``**`` matches across ``/``.
* ``?``, ``[seq]``, ``{a,b}`` and ``{1..9}`` work as in EditorConfig, and a
  backslash escapes the next character.
* A pattern containing a ``/`` is anchored to its base. A pattern without one
  matches at any depth.
* A trailing ``/`` matches directories only, so ``**/`` matches every
  directory.

``<name>`` in ``from`` **captures** what ``*`` would match there, and
``to`` and ``inputs`` paths can reuse it. For example, ``from = "in/<n>.cfg"``
with ``to = "out/<n>.dat"`` pairs ``in/a.cfg`` with ``out/a.dat``. Braces keep
their EditorConfig meaning: ``{n}`` is an alternation, not a capture.

Path Bases
^^^^^^^^^^

By default, every pattern is matched against each path relative to the
**working directory**, which must be inside a FAE repository. Where the
plan file itself lives does not matter. The paths you pass to ``ingest``
only decide which part of the tree is walked.

Each path key can name its base with a ``*_path_type`` key:

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Value
     - Relative to
   * - ``relative_to_cwd``
     - The working directory. This is the default outside a scope.
   * - ``relative_to_project_root``
     - The root of the repository the working directory is in. A plan
       written this way means the same thing from any directory in the
       project.
   * - ``relative_to_scope``
     - The scope directory. Only valid inside a scope, where it is the
       default.
   * - ``relative_to_from``
     - The directory of the path that was read. Only valid for ``to`` and
       ``inputs``.

A path never starts with ``/`` or ``./``. ``..`` is allowed only under
``relative_to_from``, and the resolved path must stay inside the repository.

Walkthrough: Building a Plan
----------------------------

This walkthrough builds the plan from the FAE README one rule at a time. The
dataset combines loose survey files, a published drone (UAS) campaign package
and a simulation run:

.. code-block:: text

   site1/plots.csv                         ← a data table
   site1/PaintRock_CSV_dd.csv              ← its data dictionary
   site1/._plots.csv                       ← macOS resource file: junk
   PaintRock_UAS/1_CampaignSummary.csv     ┐
   PaintRock_UAS/3_FlightDetails.csv       │ a published UAS package
   PaintRock_UAS/Data/Level_1/scan.las     ┘
   runs/r7/run.info                        ┐
   runs/r7/in/a.cfg                        │ a simulation run: a.cfg holds
   runs/r7/out/a.dat                       │ the parameters that produced
   runs/r7/out/b.dat                       ┘ a.dat
   grids/g2018u0.tif                       ← a geoid grid the UAS plugin needs

The plugins installed in this repository are:

* ``fae_csv`` and ``fae_essdive_dd``. Both claim ``.csv``.
* ``fae_las``, which claims ``.las``.
* ``fae_info``, which claims ``.info``.
* ``fae_cfg``, which claims ``.cfg``.
* ``fae_ess_uas``, a directory plugin that needs a ``dem`` parameter and a
  ``geoid_grid`` input.

.. note::

   The outputs below come from test group 17, which builds this tree and runs
   this plan. The test plugins are stand-ins: each writes a small fixed
   document (for example ``temperature``, ``pressure`` or ``origin``) rather
   than real metadata. Where the metadata goes is exactly what a real plan
   would do.

The plan is saved as ``plans/uas.toml`` and every command runs from the
repository root.

Step 1: Choose a Plugin for a File Type
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Start with the version and a rule that sends every ``.csv`` to ``fae_csv``:

.. code-block:: toml

   version = 1

   [[rule]]                         # rule 1
   from    = "**/*.csv"
   plugins = ["fae_csv"]

``site1/plots.csv`` matches rule 1. ``fae_csv`` reads it, and because the
rule has no ``to``, the keys ``fae_csv`` returns are stored on
``plots.csv`` itself.

Step 2: Override It for Some Files
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Data dictionaries end in ``_dd.csv`` and need ``fae_essdive_dd``. Add a
second, more specific rule **after** the first:

.. code-block:: toml

   [[rule]]                         # rule 2
   from    = "**/*_dd.csv"
   plugins = ["fae_essdive_dd"]

``site1/PaintRock_CSV_dd.csv`` matches both rules. Rule 2 comes later, so its
``plugins`` wins, and only ``fae_essdive_dd`` reads the file. Write general
rules first and the exceptions after them.

Step 3: Skip Files That Should Never Be Read
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. code-block:: toml

   [[rule]]                         # rule 3
   from   = "**/._*"
   ingest = false

``site1/._plots.csv`` matches rules 1 and 3. Rule 3 comes later and says
``ingest = false``, so nothing reads the file and nothing is written for it.
A run reports the paths it skipped, counted per rule:
``Skipped by the plan: 1 path (rule 3)``.

Step 4: Claim a Package by Its Contents
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``PaintRock_UAS`` is a package in a published format. Any directory holding
``1_CampaignSummary.csv`` and ``3_FlightDetails.csv`` has that format, and
``fae_ess_uas`` reads the whole package at once. A ``contains`` rule
recognizes such directories wherever they are:

.. code-block:: toml

   [[rule]]                         # rule 4
   from     = "**/"
   contains = ["1_CampaignSummary.csv", "3_FlightDetails.csv"]
   plugins  = ["fae_ess_uas"]
   with.fae_ess_uas   = { dem = "uav" }
   inputs.fae_ess_uas = { geoid_grid = "grids/g2018u0.tif" }
   inputs_path_type   = "relative_to_project_root"

* ``from = "**/"`` matches every directory, and ``contains`` keeps only those
  that hold every listed name directly inside them.
* ``fae_ess_uas`` reads the directory **once**, and its document is stored on
  ``PaintRock_UAS``.
* The directory is **claimed**. The walk does not descend into it, and nothing
  beneath it is offered to any rule or plugin. So ``scan.las`` is not read,
  even though ``fae_las`` claims ``.las``. The package's own ``.csv`` files
  are not read either, even though rule 1 matches them. The plan's decision
  comes before the plugins' own ``dir_rules``.
* ``with.fae_ess_uas`` gives the plugin its parameters, and
  ``inputs.fae_ess_uas`` gives it the file it reads. The values are checked
  against what the plugin declares in its ``plugin.json`` (see
  :doc:`custom_plugins`) when the plan is checked, before any file is read.
  ``inputs_path_type`` says the grid path is relative to the project root, so
  it resolves the same from any directory.

A plugin used in a claiming rule must declare ``dir_rules``. A plugin that
reads only files cannot be used on a directory:

.. include:: ../api/snippets/plugin_ingest/test_10_9a.rst

Step 5: Describe a Repeated Layout With a Scope
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Every simulation run directory has the same inner layout: ``run.info``,
``in/<name>.cfg`` and ``out/<name>.dat``. The metadata of each ``.dat`` file
is the configuration that produced it. A **scope** describes this layout once,
with patterns relative to the run directory:

.. code-block:: toml

   [[scope]]                        # scope 1
   directory = "runs/*/"
   contains  = ["run.info"]

   [[scope.rule]]                   # scope 1 rule 1
   from         = "in/<n>.cfg"
   plugins      = ["fae_cfg"]
   to           = "out/<n>.dat"
   to_path_type = "relative_to_scope"

* ``runs/r7`` matches ``runs/*/`` and holds ``run.info``, so it is a scope.
  Inside it, ``in/<n>.cfg`` means ``runs/r7/in/<n>.cfg``.
* ``runs/r7/in/a.cfg`` matches with ``n = a``. ``fae_cfg`` reads ``a.cfg``,
  and the document it returns is **added to** ``runs/r7/out/a.dat``.
  ``fae_cfg`` never opens ``a.dat``.
* ``a.cfg`` is still an ordinary path of the walk. Since ``fae_cfg`` also
  claims ``.cfg``, ``a.cfg`` gets its own metadata too, and the plugin reads
  it only once for both.
* ``a.dat`` is a target, so it is not also read on its own.
  ``runs/r7/out/b.dat`` has no matching ``in/b.cfg``, so nothing adds to it,
  and it is treated like any other file. No plugin claims ``.dat``, so it
  gets no metadata.

A path belongs to its nearest scope. The rules that apply to it are the
plan's top-level rules first, then that scope's rules, and a later rule wins
per key. Scopes nest one level in this version. A scope directory cannot also
be claimed by a ``contains`` rule, because every rule inside it would be
shadowed. Ingest reports that as an error for that directory:

.. include:: ../api/snippets/plugin_ingest/test_11_8a.rst

Step 6: Pin the Plugin Versions
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Finally, record the plugin versions the plan was written for:

.. code-block:: toml

   [plugins]
   fae_essdive_dd = "~=0.1"         # a check against what is installed

If the installed ``fae_essdive_dd`` does not satisfy ``~=0.1``, the whole
plan is refused before any file is read. Test group 17 checks this by
changing the specifier to ``~=0.2``: the run is refused with an error naming
the installed ``0.1.0``, and a file added for that run is left without
metadata:

.. include:: ../api/snippets/plugin_ingest/test_17_6a.rst

The Complete Plan
^^^^^^^^^^^^^^^^^

.. code-block:: toml

   version = 1

   [plugins]
   fae_essdive_dd = "~=0.1"         # a check against what is installed

   [[rule]]                         # rule 1
   from    = "**/*.csv"
   plugins = ["fae_csv"]

   [[rule]]                         # rule 2
   from    = "**/*_dd.csv"
   plugins = ["fae_essdive_dd"]

   [[rule]]                         # rule 3
   from   = "**/._*"
   ingest = false

   [[rule]]                         # rule 4
   from     = "**/"
   contains = ["1_CampaignSummary.csv", "3_FlightDetails.csv"]
   plugins  = ["fae_ess_uas"]
   with.fae_ess_uas   = { dem = "uav" }
   inputs.fae_ess_uas = { geoid_grid = "grids/g2018u0.tif" }
   inputs_path_type   = "relative_to_project_root"

   [[scope]]                        # scope 1
   directory = "runs/*/"
   contains  = ["run.info"]

   [[scope.rule]]                   # scope 1 rule 1
   from         = "in/<n>.cfg"
   plugins      = ["fae_cfg"]
   to           = "out/<n>.dat"
   to_path_type = "relative_to_scope"

The ``# rule N`` comments are optional. Ingest numbers rules by their
position, and its messages use those numbers.

Step 7: Check the Plan With a Dry Run
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Always dry-run a new plan first. ``--dry-run`` writes nothing. It first
prints the **routing**, one line per path with the rule that decided it, and
then the key-level plan for each path, as an ordinary dry run does:

.. include:: ../api/snippets/plugin_ingest/test_17_8a.rst

The second column of the routing table says what happens to each path:

.. list-table::
   :header-rows: 1
   :widths: 22 78

   * - Column shows
     - Meaning
   * - a plugin name
     - That plugin reads the path. The third column names the rule that
       chose it, or ``automatic`` when no rule did and the plugins' own
       ``plugin.json`` rules decided. A path read by both a rule and
       automatic selection, like ``runs/r7/in/a.cfg``, has a line for each.
       A rule with ``to`` names its target (``to runs/r7/out/a.dat``), and a
       rule that hands over values lists them (``dem=uav;
       geoid_grid=...``).
   * - ``target``
     - Metadata read from another path is added to this one, and the third
       column names the source (``from runs/r7/in/a.cfg``).
   * - ``skipped``
     - A rule with ``ingest = false`` matched.
   * - ``shadowed``
     - The path is inside a claimed directory, so the rule named in the
       third column is ignored for it.
   * - ``no plugin``
     - No rule gave it a plugin and no plugin claims it.

Check this table against what you intended before running the plan for real.

.. note::

   The suite records this dry run after the plan has already been run once,
   so the key-level part ends with ``12 unchanged. Nothing was written.``
   ``site1/other_dd.csv`` is a file the test adds after the first run.

Step 8: Run It and Inspect the Results
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Drop ``--dry-run`` to apply the plan:

.. include:: ../api/snippets/plugin_ingest/test_17_8.rst

This run was also recorded after an earlier run of the same plan. That is
why everything except the newly added ``site1/other_dd.csv`` is ``Up to
date, nothing written``. Running a plan again is safe: when nothing has
changed, nothing is written.

The metadata is where the plan put it. The UAS package carries the input it
was given. Inputs are stored as absolute paths, which the suite shortens to
``repo/...``:

.. include:: ../api/snippets/plugin_ingest/test_17_2c.rst

``run.info``, which no rule mentions, was read by automatic selection:

.. include:: ../api/snippets/plugin_ingest/test_17_2e.rst

``a.cfg`` carries its own metadata (and, through the scope rule, so does
``out/a.dat``):

.. include:: ../api/snippets/plugin_ingest/test_17_2g.rst

The skipped file, the files inside the claimed package and ``b.dat`` have
none. ``get`` exits with status 3 when a path has no metadata:

.. include:: ../api/snippets/plugin_ingest/test_17_2b.rst

.. include:: ../api/snippets/plugin_ingest/test_17_2d.rst

.. include:: ../api/snippets/plugin_ingest/test_17_2h.rst

Metadata stored by a plan can be queried with ``fae find`` like any other
metadata. Test group 17 finds the package with ``params.dem=="uav"`` and
``out/a.dat`` with ``origin=="a_cfg"`` (see :doc:`../api/find/index`).

More Rule Patterns
------------------

The following plans come from the test groups that test each feature on its
own.

A Sidecar Beside Each File
^^^^^^^^^^^^^^^^^^^^^^^^^^

A scope is not needed when the target is always in the same place relative
to the source. ``relative_to_from`` resolves ``to`` from the directory of the
path read, and is the only base that allows ``..``:

.. code-block:: toml

   version = 1

   [[rule]]
   from         = "**/in/<n>.cfg"
   plugins      = ["fae_cfg"]
   to           = "../out/<n>.dat"
   to_path_type = "relative_to_from"

.. include:: ../api/snippets/plugin_ingest/test_14_9.rst

``runs/r1/in/x.cfg`` adds to ``runs/r1/out/x.dat``, and the same happens in
every directory the pattern reaches:

.. include:: ../api/snippets/plugin_ingest/test_14_1a.rst

A ``to`` that would climb out of the repository is an error for that path:

.. include:: ../api/snippets/plugin_ingest/test_14_9a.rst

Pairing Files by Name
^^^^^^^^^^^^^^^^^^^^^

Captures pair sources and targets across directories. Here each
``A/foo_<n>.txt`` describes ``B/bam_<n>.txt``:

.. code-block:: toml

   version = 1

   [[rule]]
   from    = "A/foo_<n>.txt"
   plugins = ["fae_text"]
   to      = "B/bam_<n>.txt"
   to_path_type = "relative_to_cwd"

.. include:: ../api/snippets/plugin_ingest/test_12_10.rst

``A/foo_3.txt`` has no ``B/bam_3.txt``, so the report counts one source with
``No target``. ``B/bam_7.txt`` has no source, so it is read on its own.

Merging Many Sources Into One Target
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Several sources adding to one target is an error unless the rule says
``many = true``. Here a run's summary is described by every log the run
produced:

.. code-block:: toml

   version = 1

   [[rule]]
   from    = "A/<run>/foo_*.txt"
   plugins = ["fae_text"]
   to      = "B/<run>/summary.txt"
   to_path_type = "relative_to_cwd"
   many    = true

The documents merge per plugin in **lexical path order**, so ``foo_10``
comes before ``foo_2``. Nested objects combine, and any other value comes
from the later source. With logs ``foo_1``, ``foo_10`` and ``foo_2``, the
merged ``text.title`` is ``foo_2``'s. After ``foo_2.txt`` is renamed to
``foo_02.txt``, ``foo_10`` sorts last and its title wins:

.. include:: ../api/snippets/plugin_ingest/test_13_4.rst

Without ``many = true``, the target gets nothing, and the error says how to
allow it:

.. include:: ../api/snippets/plugin_ingest/test_13_7a.rst

Parameters and Inputs for Individual Files
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``with`` and ``inputs`` work on file rules too. They hand a plugin the same
values that ``--use P --param NAME=VALUE --input NAME=PATH`` would on the
command line:

.. code-block:: toml

   version = 1

   [[rule]]
   from    = "site/a.arg"
   plugins = ["fae_args"]
   with.fae_args   = { dem = "uav", count = 3 }
   inputs.fae_args = { geoid_grid = "grids/g.tif" }
   inputs_path_type = "relative_to_project_root"

``site/a.arg`` gets its values. ``site/b.arg`` matches no rule, and
``fae_args`` requires a ``dem`` parameter and a ``geoid_grid`` input, so it
fails with an error naming what is missing:

.. include:: ../api/snippets/plugin_ingest/test_16_8.rst

.. include:: ../api/snippets/plugin_ingest/test_16_1a.rst

Inside a scope, inputs can point at a file of the package itself. This rule
gives every ``.las`` in a UAS package the package's own flight table:

.. code-block:: toml

   version = 1

   [[scope]]
   directory = "**/"
   contains  = ["1_CampaignSummary.csv", "3_FlightDetails.csv"]

   [[scope.rule]]
   from    = "Data/Level_1/lidarPointClouds/*.las"
   plugins = ["fae_las"]
   inputs.fae_las   = { flights = "3_FlightDetails.csv" }
   inputs_path_type = "relative_to_scope"

.. include:: ../api/snippets/plugin_ingest/test_16_6a.rst

Each input is checked to exist when a path matches the rule. A missing input
is an error for that path only.

When a Plan Is Refused
----------------------

A plan that cannot be used is refused before any file is read. The error
names the file, the line and the problem, the exit status is ``1``, and
nothing is written.

A TOML syntax error:

.. include:: ../api/snippets/plugin_ingest/test_9_10.rst

An unknown key, here a misspelling of ``from``:

.. include:: ../api/snippets/plugin_ingest/test_18_6c.rst

Values for a plugin the rule does not run:

.. include:: ../api/snippets/plugin_ingest/test_16_8a.rst

A plan file that does not exist:

.. include:: ../api/snippets/plugin_ingest/test_18_6b.rst

Some problems can only be found when a path is matched, such as several
sources without ``many``, a ``to`` outside the repository, a missing input or
a scope that is also claimed. These are errors for the paths involved.
Ingest still processes every other path.

Using Plans Day to Day
----------------------

**Keep the plan with the data.** A plan file inside the repository is an
ordinary file. Ingest walks it like any other path (here no plugin claims
``.toml``), and it can be committed and shared with the data it describes:

.. include:: ../api/snippets/plugin_ingest/test_18_6.rst

**Re-routing a file that already has metadata** follows the same ownership
rules as ``--use``. If a plan sends a file to a plugin other than the one
that wrote its keys, ingest refuses to replace them, names the key, and
suggests ``--force``. Here, ``site2/PaintRock_CSV_dd.csv`` was first
ingested by ``fae_csv`` under a plan with rules 1 and 2 swapped. The plan
from steps 1 to 3 now sends it to ``fae_essdive_dd``:

.. include:: ../api/snippets/plugin_ingest/test_9_10b.rst

After ``--force``, the new plugin owns the keys, and later runs of the plan
are quiet.

**After a major plugin upgrade**, files written by the old version are
refused until you re-run with ``--upgrade``, with or without a plan:

.. include:: ../api/snippets/plugin_ingest/test_18_3b.rst

**Piped paths** go through the plan too:

.. include:: ../api/snippets/plugin_ingest/test_18_8.rst

**Subtree plugins.** A rule without ``contains`` can send a directory to a
subtree plugin, which then describes the directory and every path beneath
it, even when the plugin's own ``dir_rules`` would not claim that
directory:

.. code-block:: toml

   version = 1

   [[rule]]
   from    = "pkgs/*/"
   plugins = ["fae_sub"]

.. include:: ../api/snippets/plugin_ingest/test_18_4c.rst

Checklist for Writing a Plan
----------------------------

#. List the dataset's parts and the plugin each needs. Run
   ``fae <path> -r ingest --dry-run`` **without** a plan to see what
   automatic selection already does. Write rules only for what should
   change.
#. Write general rules first and exceptions after them, because a later
   matching rule wins per key.
#. Skip junk with ``ingest = false``. Skipping a directory also skips
   everything inside it.
#. Recognize packages by their signature files with ``contains`` and claim
   them for a directory plugin. Use a ``[[scope]]`` instead when the files
   inside should still be read, each by its own rule.
#. Use ``<name>`` captures and ``to`` when metadata belongs on another file,
   and add ``many = true`` when several sources describe one target.
#. Give every ``to`` a ``to_path_type`` and every ``inputs`` an
   ``inputs_path_type``. Prefer ``relative_to_project_root`` or
   ``relative_to_scope``, so the plan means the same from any directory.
#. Pin plugin versions in ``[plugins]``.
#. Dry-run, read the routing table, then run.

See Also
--------

* :doc:`../api/ingest/index`: the ``ingest`` command and its options
* :doc:`custom_plugins`: writing plugins, ``dir_rules``, parameters and
  inputs
* Tested examples: :ref:`examples_plugin_ingest_group_9` (plans),
  :ref:`examples_plugin_ingest_group_10` (claims),
  :ref:`examples_plugin_ingest_group_11` (scopes),
  :ref:`examples_plugin_ingest_group_12` (``from`` and ``to``),
  :ref:`examples_plugin_ingest_group_13` (``many``),
  :ref:`examples_plugin_ingest_group_14` (path types),
  :ref:`examples_plugin_ingest_group_16` (values in plans),
  :ref:`examples_plugin_ingest_group_17` (the worked example),
  :ref:`examples_plugin_ingest_group_18` (plans in a workflow)
