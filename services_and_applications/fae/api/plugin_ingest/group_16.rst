.. _examples_plugin_ingest_group_16:

Plan parameters and inputs
==========================

A rule may carry \`with.<plugin>\`, a table of parameter values, and
\`inputs.<plugin>\`, a table of input paths, for each plugin in its own
\`plugins\` list and no other. The values are checked against the plugin's
declaration when the plan is checked, before any file is visited. Input
paths may use the captures of \`from\` and are relative to what
\`inputs\_path\_type\` says; each is checked to exist when the path is
matched, an ERROR for that path otherwise. The plugin receives them exactly
as \`--use --param --input\` hands them over.


.. _example_plugin_ingest_test_16_1a:

... and the input as an absolute path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/site/a.arg get inputs.geoid_grid
   "repo/grids/g.tif"


.. _example_plugin_ingest_test_16_3c:

... and nothing was written for any of them
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site/b.arg get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_16_4:

The input beside the file is found through the capture
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/site/a.arg get inputs.geoid_grid
   "repo/site/a.tif"


.. _example_plugin_ingest_test_16_4a:

... and gets nothing
~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site/b.arg get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_16_6a:

... and the plugin received the campaign's flight table
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/Surveys/PR/Data/Level_1/lidarPointClouds/x.las get inputs.flights
   "repo/Surveys/PR/3_FlightDetails.csv"


.. _example_plugin_ingest_test_16_8:

a plan with values
~~~~~~~~~~~~~~~~~~

A plan handing its plugins parameters and inputs runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae site -r ingest --plan 'plans/values.toml'; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/site/b.arg: fae_args needs parameter 'dem', input 'geoid_grid'; give them with --use fae_args --param NAME=VALUE / --input NAME=PATH, or in a plan rule.
   Files and Directories Ingested:
   - repo/site/a.arg using fae_args plugin
   Skipped, no plugin claims these extensions:
     .tif             1 file
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_8``.


.. _example_plugin_ingest_test_16_8a:

a misplaced block
~~~~~~~~~~~~~~~~~

A with block for a plugin the rule does not run is a refusal, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae site -r ingest --plan 'plans/misplaced.toml'; echo "exit=$?"
   ERROR plans/misplaced.toml:6: rule 1: with.fae_las names a plugin the rule does not run; its plugins are: fae_args
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_8a``.

