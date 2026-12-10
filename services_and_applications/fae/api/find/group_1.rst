.. _examples_find_group_1:

Basic String Equality
=====================

Tests the fundamental string matching capability of the find command using the
equality operator (==). String equality is the most common query type and forms
the foundation of the query language.

DESIGN DECISIONS:

- String literals are quoted (double or single quotes) in queries to
  distinguish them from identifiers and numeric values

- Comparison is case-sensitive by design to match JSON semantics and provide
  predictable behavior

- The == operator performs exact matching; no partial or fuzzy matching
- Multiple files can match a single query, returning all matches
- Non-existent values never match (no null coercion)

These tests verify that basic string queries work correctly for single matches,
multiple matches, and no-match scenarios.


.. _example_find_test_1_1:

Simple string equality
~~~~~~~~~~~~~~~~~~~~~~

Find files where name equals 'apple' using glob pattern

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'name=="apple"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_1``.


.. _example_find_test_1_2:

String equality different value
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Find files where name equals 'banana'

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'name=="banana"'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_2``.


.. _example_find_test_1_3:

String equality no match
~~~~~~~~~~~~~~~~~~~~~~~~

Search for non-existent name returns empty result

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'name=="nonexistent"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_3``.


.. _example_find_test_1_4:

Multiple matches
~~~~~~~~~~~~~~~~

Find all files with category 'fruit' - returns multiple matches

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'category=="fruit"'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_4``.

