.. _examples_plugin_ingest_group_9:

Ingest plans
============

Which plugin reads a file is decided by the plugins' own declarations, and
when two claim the same extension the first by name wins, with an INFO line
naming the choice and pointing at \`--use\`. An INGEST PLAN says it once:
\`fae <path> ingest --plan FILE\` reads a TOML file of rules, each a glob
(EditorConfig syntax) with the plugins to run or \`ingest = false\` to skip.
Every pattern is matched against each path relative to the WORKING
DIRECTORY, which must be inside a fae repository; the plan file itself may
live anywhere, and where it lives means nothing.

All matching rules apply in file order and a later rule wins per key. A
path no rule gives a plugin falls back to automatic selection, exactly as
without a plan. A skipped directory is never descended into. The plan is
checked whole -- syntax, version, unknown keys, \`[plugins]\` versions,
every plugin a rule names -- before a single file is visited, and a refusal
names the file, the line and the key.


.. _example_plugin_ingest_test_9_1f:

A refused plan writes nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site1/plots.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_9_1g:

... and writes nothing
~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site1/plots.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_9_2e:

The dry run writes nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site1/plots.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_9_3b:

.\_plots.csv was skipped
~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site1/._plots.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_9_6:

A file beside the skipped directory is ingested
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site3/new.csv get
   {
       "source": "test-plugin",
       "run_id": "1"
   }


.. _example_plugin_ingest_test_9_6a:

A file inside the skipped directory is not
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/site3/archive/old.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_9_10:

a bad plan
~~~~~~~~~~

A plan that cannot be read is a refusal, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/syntax.toml'; echo "exit=$?"
   ERROR plans/syntax.toml:3: not valid TOML: Expected ']]' at the end of an array declaration (at line 3, column 7)
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_10``.


.. _example_plugin_ingest_test_9_10a:

a missing plan
~~~~~~~~~~~~~~

A plan file that does not exist is a refusal, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/missing.toml'; echo "exit=$?"
   ERROR plans/missing.toml: cannot be read: No such file or directory
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_10a``.


.. _example_plugin_ingest_test_9_10b:

a good plan
~~~~~~~~~~~

A plan that routes cleanly runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/example1.toml'; echo "exit=$?"
   5 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/site2/PaintRock_CSV_dd.csv: 'pressure' was not written by fae_essdive_dd; ingesting would replace it.
     Re-run with --force to replace it.
   Up to date, nothing written: 3 files (fae_csv)
   Up to date, nothing written: 1 file (fae_essdive_dd)
   Skipped, no plugin claims these extensions:
     .md              1 file
   Skipped by the plan: 1 path (rule 3)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_10b``.

