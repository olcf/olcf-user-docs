.. _examples_plugin_ingest_group_17:

The README's worked plan
========================

The README's 'Ingest plans' section walks one tree through one plan: rules
that pick a plugin for a file (1, 2), a rule that skips (3), a rule that
claims a package by its contents and hands its plugin parameters and an
input (4), and a scope whose rule extracts from one file and adds the
metadata to another (scope 1 rule 1). Groups 9 to 16 test each of those
alone; this group runs the whole plan exactly as the README prints it and
checks that every path lands where the README says it does -- in the dry
run, in the stored metadata, in the report, on a second run, and when the
metadata is queried back with \`fae find\`.


.. _example_plugin_ingest_test_17_1k:

The dry run writes nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site1/plots.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_2b:

.\_plots.csv has nothing
~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site1/._plots.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_2c:

... and handed the geoid grid as an absolute path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/PaintRock_UAS get inputs.geoid_grid
   "repo/grids/g2018u0.tif"


.. _example_plugin_ingest_test_17_2d:

... nor the package's own csv
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/PaintRock_UAS/1_CampaignSummary.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_2e:

run.info was ingested automatically
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/runs/r7/run.info get run_id
   "7"


.. _example_plugin_ingest_test_17_2g:

a.cfg also carries its own metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/runs/r7/in/a.cfg get origin
   "a_cfg"


.. _example_plugin_ingest_test_17_2h:

b.dat, which nothing adds to and nothing claims, has nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/runs/r7/out/b.dat get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_6a:

... and nothing at all was written
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site1/other_dd.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_8:

the README's plan
~~~~~~~~~~~~~~~~~

The README's worked plan runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/uas.toml'; echo "exit=$?"
   7 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/site1/other_dd.csv using fae_essdive_dd plugin
   Up to date, nothing written: 2 files (fae_cfg)
   Up to date, nothing written: 1 file (fae_csv)
   Up to date, nothing written: 1 file (fae_ess_uas)
   Up to date, nothing written: 1 file (fae_essdive_dd)
   Up to date, nothing written: 1 file (fae_info)
   Skipped, no plugin claims these extensions:
     .dat             1 file
     .tif             1 file
   Skipped by the plan: 1 path (rule 3)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_8``.


.. _example_plugin_ingest_test_17_8a:

the README's plan, dry
~~~~~~~~~~~~~~~~~~~~~~

The README's worked plan dry-runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/uas.toml' --dry-run; echo "exit=$?"
   7 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   Plan plans/uas.toml, anchored at repo:
     PaintRock_UAS                        fae_ess_uas     rule 4 (contains), claims the directory; dem=uav; geoid_grid=grids/g2018u0.tif
     PaintRock_UAS/1_CampaignSummary.csv  shadowed        rule 1 ignored, inside PaintRock_UAS
     PaintRock_UAS/3_FlightDetails.csv    shadowed        rule 1 ignored, inside PaintRock_UAS
     grids/g2018u0.tif                    no plugin       no rule, no automatic match
     runs/r7/in/a.cfg                     fae_cfg         automatic
     runs/r7/in/a.cfg                     fae_cfg         scope 1 rule 1, in runs/r7/, to runs/r7/out/a.dat
     runs/r7/out/a.dat                    target          scope 1 rule 1, from runs/r7/in/a.cfg
     runs/r7/out/b.dat                    no plugin       no rule, no automatic match
     runs/r7/run.info                     fae_info        automatic
     site1/._plots.csv                    skipped         rule 3
     site1/PaintRock_CSV_dd.csv           fae_essdive_dd  rule 2
     site1/other_dd.csv                   fae_essdive_dd  rule 2
     site1/plots.csv                      fae_csv         rule 1
   repo/PaintRock_UAS  <-  fae_ess_uas 0.1.0
     = inputs        {"geoid_grid": "repo/grids/g2018u0.tif"}
     = params        {"dem": "uav"}
   resulting document:
   {
       "inputs": {
           "geoid_grid": "repo/grids/g2018u0.tif"
       },
       "params": {
           "dem": "uav"
       }
   }
   repo/runs/r7/in/a.cfg  <-  fae_cfg 0.1.0
     = origin        "a_cfg"
   resulting document:
   {
       "origin": "a_cfg"
   }
   repo/runs/r7/out/a.dat  <-  fae_cfg 0.1.0
     = origin        "a_cfg"
   resulting document:
   {
       "origin": "a_cfg"
   }
   repo/runs/r7/run.info  <-  fae_info 0.1.0
     = run_id        "7"
     = source        "test-plugin"
   resulting document:
   {
       "run_id": "7",
       "source": "test-plugin"
   }
   repo/site1/PaintRock_CSV_dd.csv  <-  fae_essdive_dd 0.1.0
     = pressure      "2"
     = source        "test-plugin"
   resulting document:
   {
       "pressure": "2",
       "source": "test-plugin"
   }
   repo/site1/other_dd.csv  <-  fae_essdive_dd 0.1.0
     = pressure      "5"
     = source        "test-plugin"
   resulting document:
   {
       "pressure": "5",
       "source": "test-plugin"
   }
   repo/site1/plots.csv  <-  fae_csv 0.1.0
     = source        "test-plugin"
     = temperature   "1"
   resulting document:
   {
       "source": "test-plugin",
       "temperature": "1"
   }
   12 unchanged. Nothing was written.
   Skipped, no plugin claims these extensions:
     .dat             1 file
     .tif             1 file
   Skipped by the plan: 1 path (rule 3)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_8a``.

