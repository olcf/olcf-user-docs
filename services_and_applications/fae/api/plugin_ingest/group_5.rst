.. _examples_plugin_ingest_group_5:

Ingest with paths from standard input
=====================================

'fae - ingest' reads the paths to ingest from standard input, one per line,
so a list produced by another command can be ingested in one run.

DESIGN DECISIONS:

- '-' in the path position reads the paths from stdin
- Paths read from stdin are NAMED paths, exactly as if typed: one no plugin
  claims is reported in the same 'no plugin claims' summary

- A '.' read from stdin is a path like any other, not the sweep shorthand
- No paths on stdin: a warning on stderr, nothing ingested, exit 0


.. _example_plugin_ingest_test_5_1:

A piped path is ingested
~~~~~~~~~~~~~~~~~~~~~~~~

Paths on standard input are ingested like typed ones

**Command:**

.. code-block:: console

   $ printf 'a.tlog\nb.tlog\n' | fae - ingest
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/a.tlog using fae_testplug plugin
   - repo/b.tlog using fae_testplug plugin

**Get metadata:**

.. code-block:: console

   $ fae ./a.tlog get temperature
   "300"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_1``.


.. _example_plugin_ingest_test_5_2:

Every piped path is ingested
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The second path of the same list was ingested too

**Get metadata:**

.. code-block:: console

   $ fae ./b.tlog get temperature
   "310"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_2``.


.. _example_plugin_ingest_test_5_3:

An unclaimed piped path is reported
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A path no plugin claims is named in the 'no plugin claims' summary

**Command:**

.. code-block:: console

   $ printf './notes.txt\n' | fae - ingest
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   Skipped, no plugin claims these extensions:
     .txt             1 file

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_3``.


.. _example_plugin_ingest_test_5_4:

A piped path is reported exactly like a typed one
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The output of ingest is the same whether the path was typed or piped

**Command:**

.. code-block:: console

   $ fae ./notes.txt ingest
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   Skipped, no plugin claims these extensions:
     .txt             1 file

**Command:**

.. code-block:: console

   $ printf './notes.txt\n' | fae - ingest
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   Skipped, no plugin claims these extensions:
     .txt             1 file

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_4``.


.. _example_plugin_ingest_test_5_5:

No piped paths is a warning
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Nothing on standard input: a warning, nothing ingested

**Command:**

.. code-block:: console

   $ printf '' | fae - ingest; echo "exit=$?"
   WARNING no paths on standard input; nothing to do
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_5``.


.. _example_plugin_ingest_test_5_6:

No piped paths exits 0
~~~~~~~~~~~~~~~~~~~~~~

The warning is not a failure

**Command:**

.. code-block:: console

   $ printf '' | fae - ingest; echo "exit=$?"
   WARNING no paths on standard input; nothing to do
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_6``.

