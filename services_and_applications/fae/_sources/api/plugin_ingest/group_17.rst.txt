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


.. _example_plugin_ingest_test_17_1:

... by rule 1
~~~~~~~~~~~~~

Checked: test\_output\_contains: rule 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1``.


.. _example_plugin_ingest_test_17_1a:

... by rule 2
~~~~~~~~~~~~~

Checked: test\_output\_contains: rule 2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1a``.


.. _example_plugin_ingest_test_17_1b:

... by rule 3
~~~~~~~~~~~~~

Checked: test\_output\_contains: rule 3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1b``.


.. _example_plugin_ingest_test_17_1c:

... and its input
~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: geoid\_grid=grids/g2018u0.tif

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1c``.


.. _example_plugin_ingest_test_17_1d:

The .las inside the claim is never offered, though fae\_las claims .las
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: scan.las

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1d``.


.. _example_plugin_ingest_test_17_1e:

... naming the rule the claim overrode
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: rule 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1e``.


.. _example_plugin_ingest_test_17_1f:

... and goes to the plugin that claims .info
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_info

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1f``.


.. _example_plugin_ingest_test_17_1g:

... for out/a.dat in the scope
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: to runs/r7/out/a.dat

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1g``.


.. _example_plugin_ingest_test_17_1h:

... read by the plugin that claims .cfg
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_cfg

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1h``.


.. _example_plugin_ingest_test_17_1i:

... of a.cfg
~~~~~~~~~~~~

Checked: test\_output\_contains: from runs/r7/in/a.cfg

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1i``.


.. _example_plugin_ingest_test_17_1j:

b.dat, with no in/b.cfg, is read on its own
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: no plugin

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1j``.


.. _example_plugin_ingest_test_17_1k:

The dry run writes nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~

17.1k The dry run writes nothing

**Command:**

.. code-block:: console

   $ fae repo/site1/plots.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_2:

... from fae\_csv
~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_csv 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_2``.


.. _example_plugin_ingest_test_17_2a:

... from fae\_essdive\_dd alone
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_essdive\_dd 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_2a``.


.. _example_plugin_ingest_test_17_2b:

.\_plots.csv has nothing
~~~~~~~~~~~~~~~~~~~~~~~~

17.2b .\_plots.csv has nothing

**Command:**

.. code-block:: console

   $ fae repo/site1/._plots.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_2c:

... and handed the geoid grid as an absolute path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

17.2c ... and handed the geoid grid as an absolute path

**Get metadata:**

.. code-block:: console

   $ fae repo/PaintRock_UAS get inputs.geoid_grid
   "repo/grids/g2018u0.tif"


.. _example_plugin_ingest_test_17_2d:

... nor the package's own csv
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

17.2d ... nor the package's own csv

**Command:**

.. code-block:: console

   $ fae repo/PaintRock_UAS/1_CampaignSummary.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_2e:

run.info was ingested automatically
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

17.2e run.info was ingested automatically

**Get metadata:**

.. code-block:: console

   $ fae repo/runs/r7/run.info get run_id
   "7"


.. _example_plugin_ingest_test_17_2f:

... written by fae\_cfg and never read on its own
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_cfg 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_2f``.


.. _example_plugin_ingest_test_17_2g:

a.cfg also carries its own metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

17.2g a.cfg also carries its own metadata

**Get metadata:**

.. code-block:: console

   $ fae repo/runs/r7/in/a.cfg get origin
   "a_cfg"


.. _example_plugin_ingest_test_17_2h:

b.dat, which nothing adds to and nothing claims, has nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

17.2h b.dat, which nothing adds to and nothing claims, has nothing

**Command:**

.. code-block:: console

   $ fae repo/runs/r7/out/b.dat get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_3:

The report counts what the plan skipped, per rule
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Skipped by the plan: 1 path (rule 3)

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_3``.


.. _example_plugin_ingest_test_17_3a:

... lists b.dat among the extensions no plugin claims
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: .dat

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_3a``.


.. _example_plugin_ingest_test_17_3b:

... and never mentions the shadowed scan.las
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: scan.las

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_3b``.


.. _example_plugin_ingest_test_17_4:

A second run of the same plan finds everything up to date
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Up to date, nothing written

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_4``.


.. _example_plugin_ingest_test_17_4a:

... and the repository is byte-for-byte unchanged
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: 9a1122f74c3352d3de499443d1c979a609e595cf3cf8abad0be9a3d72cd38293  ./.gitignore

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_4a``.


.. _example_plugin_ingest_test_17_5:

find locates the package by the parameter it was run with
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: PaintRock\_UAS

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_5``.


.. _example_plugin_ingest_test_17_5a:

... and the source it was read from
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: runs/r7/in/a.cfg

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_5a``.


.. _example_plugin_ingest_test_17_5b:

... and not the shadowed scan.las
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: scan.las

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_5b``.


.. _example_plugin_ingest_test_17_6:

... naming the version that is there
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_6``.


.. _example_plugin_ingest_test_17_6a:

... and nothing at all was written
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

17.6a ... and nothing at all was written

**Command:**

.. code-block:: console

   $ fae repo/site1/other_dd.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_17_7:

The dry run routes through every kind of rule
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: scope 1 rule 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_7``.


.. _example_plugin_ingest_test_17_7a:

Worker processes route the whole plan the same as the inline run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal:   PaintRock\_UAS                        fae\_ess\_uas     rule 4 (contains), claims the directory; dem=uav; geoid\_grid=grids/g2018u0.tif

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_7a``.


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

