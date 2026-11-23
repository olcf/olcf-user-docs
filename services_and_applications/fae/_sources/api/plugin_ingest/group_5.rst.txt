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

Checked: test\_output\_contains: 300

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_1``.


.. _example_plugin_ingest_test_5_2:

Every piped path is ingested
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: 310

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_2``.


.. _example_plugin_ingest_test_5_3:

An unclaimed piped path is reported
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: no plugin claims these extensions

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_3``.


.. _example_plugin_ingest_test_5_4:

A piped path is reported exactly like a typed one
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The output of ingest is the same whether the path was typed or piped

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_4``.


.. _example_plugin_ingest_test_5_5:

No piped paths is a warning
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: no paths on standard input; nothing to do

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_5``.


.. _example_plugin_ingest_test_5_6:

No piped paths exits 0
~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_6``.

