.. _examples_find_group_7:

Wildcard Patterns
=================

Tests shell glob pattern expansion for file selection. Globs provide flexible
file targeting without requiring the -r flag for recursion.

DESIGN DECISIONS:

- Glob expansion happens in the SHELL before fae receives arguments
- fae sees the expanded list of files, not the glob pattern itself
- This leverages existing shell behavior users already understand
- \*.txt, \*.json, etc. filter by extension at the shell level
- Directories matched by globs are tested as entries themselves without -r;
  their contents are not searched

- Globs can be combined with queries for precise file+metadata filtering

An unquoted glob is expanded by the shell. A quoted pattern ('./\*',
'./\*\*/\*.txt') reaches fae unexpanded, and fae matches it against tracked paths;
fae supports \* and ? only, and treats [ literally.


.. _example_find_test_7_1:

Wildcard \*.txt
~~~~~~~~~~~~~~~

Shell glob \*.txt expands to only .txt files before fae receives arguments

**Find files:**

.. code-block:: console

   $ fae *.txt find 'category=="fruit"'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_1``.


.. _example_find_test_7_2:

Wildcard \*.json
~~~~~~~~~~~~~~~~

Search only JSON files using glob pattern

**Find files:**

.. code-block:: console

   $ fae *.json find 'category=="vegetable"'
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_2``.


.. _example_find_test_7_3:

Wildcard with query
~~~~~~~~~~~~~~~~~~~

Combine glob pattern with numeric query

**Find files:**

.. code-block:: console

   $ fae *.txt find 'price<=5'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_3``.


.. _example_find_test_7_4:

Wildcard does not search directory contents
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

When \* includes directories, their contents are not searched without -r

**Find files:**

.. code-block:: console

   $ fae * find 'category=="fruit"'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_4``.

