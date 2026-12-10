``ingest``
==========

``fae <path> ingest`` runs the installed plugin that handles each path and
stores the metadata it returns. Introduced in
:doc:`../../user_guide/custom_plugins`, which also explains installing and
trusting plugins and how ingest stores metadata. The examples in the final appendix come
from the test suite. ``fae <path> ingest --help`` describes all of it in full.

Syntax
------

.. code-block:: console

   $ fae <path>... [-r] ingest [--use PLUGIN[SPEC]] [--from FILE ...] [--plan FILE]
                               [--param NAME=VALUE ...] [--input NAME=PATH ...]
                               [--force] [--upgrade] [--dry-run [--json]] [-v]
   $ fae - ingest [...]

``-r`` ingests everything under each path, and must come before ``ingest``.
``-`` reads the paths from standard input (see :ref:`pipelines`). ``-r`` does
not descend into nested repositories, which use their own plugins.

Options
-------

.. list-table::
   :header-rows: 1
   :widths: 28 72

   * - Option
     - Effect
   * - ``--use PLUGIN[SPEC]``
     - Run this plugin, whatever the path is called. An optional version
       requirement in pip's form (``'fae_nwchem>=0.1,<1'``) is checked
       against the installed version, and the run is refused if it does not
       match.
   * - ``--from FILE``
     - Run the plugin on ``FILE`` and store the result on ``<path>``.
       Repeatable; several inputs are combined key by key, the later one
       winning. ``FILE`` gains no metadata itself.
   * - ``--param NAME=VALUE``
     - A parameter for the plugin named by ``--use``, checked against what
       the plugin declares. ``VALUE`` is read as JSON when it is JSON, as a
       string otherwise. Repeatable.
   * - ``--input NAME=PATH``
     - An input file for the plugin named by ``--use``, checked to exist and
       passed as an absolute path. Repeatable.
   * - ``--plan FILE``
     - Route paths to plugins with the TOML plan in ``FILE`` (see
       `Ingest Plans`_). Cannot be combined with ``--use`` or ``--from``.
   * - ``--force``
     - Replace a key the plugin does not own: one you set, or one another
       plugin wrote.
   * - ``--upgrade``
     - Replace metadata written by an incompatible (different major)
       version of the plugin.
   * - ``--dry-run``
     - Run the plugins and write nothing; show which keys would be added,
       replaced, removed or left alone. ``--json`` prints it as JSON.
   * - ``-v``, ``--verbose``
     - Also explain the defaults ingest applies, such as the thread
       settings of warm-fork plugins.

Parameters and Inputs
---------------------

A plugin can declare ``parameters`` (a JSON Schema for its settings) and
``inputs`` (named files it reads) in its ``plugin.json``. FAE checks every
value, and that every input exists, before any plugin runs, and passes them
after the path, as ``--param NAME=VALUE`` and ``--input NAME=/absolute/path``:

.. include:: ../snippets/plugin_ingest/test_15_8.rst

A value the plugin's schema does not allow is refused:

.. include:: ../snippets/plugin_ingest/test_15_8a.rst

A plugin that declares neither refuses both options. See
:ref:`examples_plugin_ingest_group_15` for more.

Directory Plugins
-----------------

A plugin with ``dir_rules`` in its ``plugin.json`` reads a directory as one
dataset and stores its metadata on the directory. With ``contains``, it
claims any directory holding all the names listed, whatever the directory is
called. Nothing inside a claimed directory is ingested on its own. See
:ref:`examples_plugin_ingest_group_6`.

A directory plugin with ``"output": "subtree"`` describes every path beneath
the directory in one run: it prints JSON Lines, one record per path, relative
to the directory:

.. code-block:: text

   {"path": ".", "metadata": {"kind": "package"}}
   {"path": "cam0/f1.jpg", "metadata": {"role": "frame"}}
   {"path": "plot.kml", "error": "no Placemark elements"}

Each record is stored on its own path, under the same ownership and version
rules as any other ingest. A record FAE cannot act on (a path outside the
directory, under ``.fae``, in a nested repository, missing, named twice, or
carrying a key the plugin does not declare) is refused on its own, and the
rest are still stored. A plugin that exits with an error stores nothing. See
:ref:`examples_plugin_ingest_group_7`.

CPU Budget
----------

``FAE_CONCURRENCY`` (the ``concurrency`` setting) is the number of plugin
processes ingest runs at once. Each process is told its share in
``FAE_PLUGIN_WORKERS``: ``1`` for an ordinary plugin. A subtree plugin that
declares ``"parallel": true`` runs alone, after the others, with the whole
budget. Under a batch scheduler, set ``FAE_CONCURRENCY`` to the CPUs the job
reserved, and the plugins inherit it.

In warm-fork mode, ``OMP_NUM_THREADS``, ``OPENBLAS_NUM_THREADS``,
``MKL_NUM_THREADS`` and ``NUMEXPR_NUM_THREADS`` default to ``1`` in each
plugin process. If you set one yourself, ingest warns when that many threads
per process, times the processes running at once, is more than the machine's
CPUs. See :ref:`examples_plugin_ingest_group_8`.

Ingest Plans
------------

Without a plan, the plugins' own ``plugin.json`` rules decide which plugin
reads each path, and its metadata is stored on that path. A plan, given with
``--plan FILE``, is a TOML file of rules that decide this per path instead.
See :doc:`../../user_guide/ingest_plans` for a step-by-step guide.
A rule can:

* choose the plugins for paths matching a pattern (``from`` and
  ``plugins``), with a later matching rule winning per key;
* skip paths (``ingest = false``);
* claim a directory by what it contains (``contains``);
* give a plugin its parameters and inputs (``with.<plugin>`` and
  ``inputs.<plugin>``);
* extract metadata from one path and store it on another (``to``), for
  example from each ``in/<n>.cfg`` onto ``out/<n>.dat``, and merge several
  sources onto one target (``many = true``);
* apply only inside directories that match a ``[[scope]]``.

The whole plan is checked before any file is read. A mistake is refused with
the file, line and key:

.. include:: ../snippets/plugin_ingest/test_9_10.rst

``--dry-run`` shows which rule decided each path before showing the key-level
plan. A run reports the paths the plan skipped:

.. include:: ../snippets/plugin_ingest/test_9_10b.rst

``fae <path> ingest --help`` walks one tree through a complete plan, and
describes pattern syntax and what each path is relative to.

Exit Status
-----------

Ingest exits ``1`` only when **no** path was ingested. A path that no plugin
handles is a warning, not an error. When some paths fail and others succeed,
each failure is reported and ingest exits ``0``:

.. include:: ../snippets/plugin_ingest/test_7_3c.rst

See :ref:`exit-codes` for the codes shared by all commands.

.. _examples_ingest:

Examples
--------

.. The plugin_ingest test suite covers both `fae plugin` and `fae <path>
   ingest`. Until it is split, the examples for this
   page are in the final appendix; remove this section when the generator
   writes an `ingest` suite here.

The ``ingest`` examples are in the ``plugin_ingest`` test suite:

* :ref:`examples_plugin_ingest_group_2`: ingesting through a plugin
* :ref:`examples_plugin_ingest_group_3`: paths no plugin handles
* :ref:`examples_plugin_ingest_group_4`: provenance and re-ingest
* :ref:`examples_plugin_ingest_group_5`: paths from standard input
* :ref:`examples_plugin_ingest_group_6`: directories claimed by their contents
* :ref:`examples_plugin_ingest_group_7`: plugins that describe a whole subtree
* :ref:`examples_plugin_ingest_group_8`: the CPU budget
* :ref:`examples_plugin_ingest_group_9`: plans
* :ref:`examples_plugin_ingest_group_10`: claiming directories in a plan
* :ref:`examples_plugin_ingest_group_11`: scopes
* :ref:`examples_plugin_ingest_group_12`: ``from`` and ``to``
* :ref:`examples_plugin_ingest_group_13`: ``many``
* :ref:`examples_plugin_ingest_group_14`: path types
* :ref:`examples_plugin_ingest_group_15`: parameters and inputs
* :ref:`examples_plugin_ingest_group_16`: values in plans
* :ref:`examples_plugin_ingest_group_17`: the worked example
* :ref:`examples_plugin_ingest_group_18`: plans in a workflow
* :ref:`examples_plugin_ingest_group_19`: the quickstart
