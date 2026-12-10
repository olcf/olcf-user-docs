.. _examples_plugin_ingest_group_13:

Plan many
=========

A run's summary is described by every log the run produced. \`many = true\`
on a rule with \`to\` lets several sources add to one target: their
documents merge per plugin in LEXICAL PATH ORDER, nested objects combining
and every other value taken from the later source, and the merged document
is added to the target. Without \`many\`, several sources adding to one
target are an error, saying how to allow them.


.. _example_plugin_ingest_test_13_2a:

A summary nothing adds to is read on its own
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/B/run8/summary.txt get text.title
   "summary itself"


.. _example_plugin_ingest_test_13_3a:

... and the target gets nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/B/run9/summary.txt get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_13_4:

With foo\_02 first, foo\_10 is last and its title wins
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/B/run7/summary.txt get text.title
   "Run 7 (rerun)"


.. _example_plugin_ingest_test_13_7:

a plan with many
~~~~~~~~~~~~~~~~

A plan merging many sources runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/example5.toml'; echo "exit=$?"
   11 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/B/run7/summary.txt using fae_text plugin
   Up to date, nothing written: 7 files (fae_text)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_7``.


.. _example_plugin_ingest_test_13_7a:

several sources without many
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Several sources without many are an error, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae A/run9 B/run9 -r ingest --plan 'plans/one.toml'; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   ERROR B/run9/summary.txt: rule 1: 2 sources add to it (A/run9/foo_a.txt, A/run9/foo_b.txt); say many = true to merge them.
   Up to date, nothing written: 2 files (fae_text)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_7a``.

