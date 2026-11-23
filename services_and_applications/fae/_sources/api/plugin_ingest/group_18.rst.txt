.. _examples_plugin_ingest_group_18:

Plans in the workflow
=====================

A plan changes WHICH plugin reads a path and WHERE its metadata lands, and
nothing else: every other rule of ingest still holds. Paths piped to
\`fae - ingest --plan\` are routed like typed ones. A plan that sends a file
to a different plugin than the one that wrote its keys meets the same
ownership refusal as \`--use\` would, and \`--force\` resolves it the same
way. A plugin upgraded across a major version is refused for the files it
wrote, and \`--upgrade\` replaces them, plan or no plan. A rule may route a
directory to a subtree plugin, which then describes every path beneath it.
The plan file is an ordinary file wherever it lives, its own tree included.
A refused plan exits non-zero and writes nothing; a dry run exits zero.


.. _example_plugin_ingest_test_18_1:

... every piped path
~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: site/y\_dd.csv using fae\_csv

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_1``.


.. _example_plugin_ingest_test_18_1a:

... and carries the plugin's keys
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

18.1a ... and carries the plugin's keys

**Get metadata:**

.. code-block:: console

   $ fae repo/site/y_dd.csv get pressure
   "2"


.. _example_plugin_ingest_test_18_1b:

... from the plugin the plan named
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_csv 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_1b``.


.. _example_plugin_ingest_test_18_2:

... and the way out
~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: \\-\\-force

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_2``.


.. _example_plugin_ingest_test_18_2a:

The file keeps the first plugin's document
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

18.2a The file keeps the first plugin's document

**Get metadata:**

.. code-block:: console

   $ fae repo/site/y_dd.csv get source
   "test-plugin"


.. _example_plugin_ingest_test_18_2b:

The file the plan did not re-route is up to date
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Up to date, nothing written: 1 file (fae\_csv)

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_2b``.


.. _example_plugin_ingest_test_18_2c:

... so the document is now its
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

18.2c ... so the document is now its

**Get metadata:**

.. code-block:: console

   $ fae repo/site/y_dd.csv get source
   "essdive-dd"


.. _example_plugin_ingest_test_18_2d:

... and its provenance names it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_essdive\_dd 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_2d``.


.. _example_plugin_ingest_test_18_2e:

... with nothing refused
~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: ERROR

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_2e``.


.. _example_plugin_ingest_test_18_3:

The plugin is upgraded across a major version
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: 1.0.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_3``.


.. _example_plugin_ingest_test_18_3a:

... and the way out
~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: \\-\\-upgrade

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_3a``.


.. _example_plugin_ingest_test_18_3b:

... exiting non-zero when nothing else was ingested
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 1

**Command:**

.. code-block:: console

   $ fae site/x.csv ingest --plan plans/dd.toml; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/site/x.csv: stored metadata came from fae_csv 0.1.0; installed is 1.0.0.
     Re-run with --upgrade to replace it, or install fae_csv 0.x.
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_3b``.


.. _example_plugin_ingest_test_18_3c:

The refused file keeps its metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

18.3c The refused file keeps its metadata

**Get metadata:**

.. code-block:: console

   $ fae repo/site/x.csv get temperature
   "1"


.. _example_plugin_ingest_test_18_3d:

... and recording the new version
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_csv 1.0.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_3d``.


.. _example_plugin_ingest_test_18_4:

Without the plan, the plugin's own dir\_rules do not claim the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_sub

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_4``.


.. _example_plugin_ingest_test_18_4a:

... as a claim
~~~~~~~~~~~~~~

Checked: test\_output\_contains: rule 1, claims the directory

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_4a``.


.. _example_plugin_ingest_test_18_4b:

... the directory included
~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: pkgs/p1  <-  fae\_sub

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_4b``.


.. _example_plugin_ingest_test_18_4c:

... every file beneath it
~~~~~~~~~~~~~~~~~~~~~~~~~

18.4c ... every file beneath it

**Get metadata:**

.. code-block:: console

   $ fae repo/pkgs/p1/notes.txt get role
   "txt"


.. _example_plugin_ingest_test_18_4d:

... each written by the subtree plugin
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_sub 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_4d``.


.. _example_plugin_ingest_test_18_5:

... that no rule decides
~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: no rule

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_5``.


.. _example_plugin_ingest_test_18_5a:

The real run counts the plans among the extensions nothing claims
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: .toml

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_5a``.


.. _example_plugin_ingest_test_18_5b:

... and writes nothing on them
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

18.5b ... and writes nothing on them

**Command:**

.. code-block:: console

   $ fae repo/plans/dd.toml get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_18_6:

A dry run exits 0
~~~~~~~~~~~~~~~~~

Run, expecting exit code 0

**Command:**

.. code-block:: console

   $ fae . -r ingest --plan plans/dd.toml --dry-run; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   Plan repo/plans/dd.toml, anchored at repo:
     pkgs/p1/cam0/f1.jpg  no plugin       no rule, no automatic match
     pkgs/p1/notes.txt    no plugin       no rule, no automatic match
     plans/all_csv.toml   no plugin       no rule, no automatic match
     plans/dd.toml        no plugin       no rule, no automatic match
     plans/packages.toml  no plugin       no rule, no automatic match
     site/x.csv           fae_csv         rule 1
     site/y_dd.csv        fae_essdive_dd  rule 2
   repo/site/x.csv  <-  fae_csv 1.0.0
     = source        "test-plugin"
     = temperature   "2"
   resulting document:
   {
       "source": "test-plugin",
       "temperature": "2"
   }
   repo/site/y_dd.csv  <-  fae_essdive_dd 0.1.0
     = pressure      "2"
     = source        "essdive-dd"
   resulting document:
   {
       "pressure": "2",
       "source": "essdive-dd"
   }
   4 unchanged. Nothing was written.
   Skipped, no plugin claims these extensions:
     .jpg             1 file
     .toml            3 files
     .txt             1 file
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_6``.


.. _example_plugin_ingest_test_18_6a:

A run that ingests or finds everything up to date exits 0
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 0

**Command:**

.. code-block:: console

   $ fae . -r ingest --plan plans/dd.toml; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   Up to date, nothing written: 1 file (fae_csv)
   Up to date, nothing written: 1 file (fae_essdive_dd)
   Skipped, no plugin claims these extensions:
     .jpg             1 file
     .toml            3 files
     .txt             1 file
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_6a``.


.. _example_plugin_ingest_test_18_6b:

A plan file that does not exist exits 1
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 1

**Command:**

.. code-block:: console

   $ fae . -r ingest --plan plans/missing.toml; echo "exit=$?"
   ERROR repo/plans/missing.toml: cannot be read: No such file or directory
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_6b``.


.. _example_plugin_ingest_test_18_6c:

A plan with an unknown key exits 1
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 1

**Command:**

.. code-block:: console

   $ fae . -r ingest --plan plans/bad.toml; echo "exit=$?"
   ERROR repo/plans/bad.toml:4: rule 1: unknown key 'matches'
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_6c``.


.. _example_plugin_ingest_test_18_6d:

--plan beside --use exits 1
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 1

**Command:**

.. code-block:: console

   $ fae site/x.csv ingest --plan plans/dd.toml --use fae_csv; echo "exit=$?"
   ERROR --plan cannot be combined with --use: the plan says which plugin runs where.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_6d``.


.. _example_plugin_ingest_test_18_7:

... and the patterns are anchored there
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: repo/site:

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_7``.


.. _example_plugin_ingest_test_18_7a:

... so the rows are relative to it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: rule 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_7a``.


.. _example_plugin_ingest_test_18_8:

piped paths with a plan
~~~~~~~~~~~~~~~~~~~~~~~

Paths piped to a plan run without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && printf 'site/x.csv\n' | fae - ingest --plan plans/dd.toml; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   Up to date, nothing written: 1 file (fae_csv)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_8``.


.. _example_plugin_ingest_test_18_8a:

a re-routing plan
~~~~~~~~~~~~~~~~~

A plan that re-routes an ingested file is a refusal, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae site -r ingest --plan plans/all_csv.toml; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/site/y_dd.csv: stored metadata came from fae_csv 0.1.0; installed is 1.0.0.
     Re-run with --upgrade to replace it, or install fae_csv 0.x.
   Up to date, nothing written: 1 file (fae_csv)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_8a``.


.. _example_plugin_ingest_test_18_8b:

a subtree plugin under a plan
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A rule routing a directory to a subtree plugin runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan plans/packages.toml; echo "exit=$?"
   3 files matched for ingestion; 3 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/site/y_dd.csv: stored metadata came from fae_csv 0.1.0; installed is 1.0.0.
     Re-run with --upgrade to replace it, or install fae_csv 0.x.
   INFO .csv is claimed by fae_csv and fae_essdive_dd; chose fae_csv (first by name). Name one explicitly with --use.
   Up to date, nothing written: 1 file (fae_csv)
   Up to date, nothing written: 3 files (fae_sub)
   Skipped, no plugin claims these extensions:
     .toml            4 files
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_8b``.

