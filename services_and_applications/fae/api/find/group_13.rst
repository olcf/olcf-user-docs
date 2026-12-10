.. _examples_find_group_13:

Combined Complex Queries
========================

Tests combining multiple query features: nested keys, logical operators, recursion,
and globs. This validates that features compose correctly.

DESIGN DECISIONS:

- All query features should be orthogonal and composable
- Combining features should not cause unexpected interactions
- Recursive search + complex queries should work efficiently
- Glob patterns + logical operators should work together
- No artificial restrictions on combining features

Composability is a core design principle. Users should be able to combine any
features without consulting a compatibility matrix. These tests verify that
the implementation achieves this goal.


.. _example_find_test_13_1:

Multiple nested AND
~~~~~~~~~~~~~~~~~~~

AND with multiple nested key conditions

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'details.color=="red" and details.weight>100'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_1``.


.. _example_find_test_13_2:

Recursive with AND
~~~~~~~~~~~~~~~~~~

Recursive search combined with AND operator

**Find files:**

.. code-block:: console

   $ fae "find_test_dir" -r find 'category=="fruit" and price>12'
   subdir1/file4.txt
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_2``.


.. _example_find_test_13_3:

Wildcard with AND
~~~~~~~~~~~~~~~~~

Glob pattern combined with AND conditions

**Find files:**

.. code-block:: console

   $ fae *.txt find 'category=="fruit" and price<8'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_3``.


.. _example_find_test_13_4:

Recursive with OR
~~~~~~~~~~~~~~~~~

Recursive search combined with OR operator

**Find files:**

.. code-block:: console

   $ fae "find_test_dir" -r find 'name=="apple" or name=="fig"'
   file1.txt
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_4``.

