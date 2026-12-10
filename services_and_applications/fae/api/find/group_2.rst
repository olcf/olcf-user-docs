.. _examples_find_group_2:

Numeric Comparisons
===================

Tests numeric comparison operators for querying metadata with numeric values.
Numbers are automatically detected (no quotes) and compared using standard
numeric semantics.

DESIGN DECISIONS:

- Unquoted numeric literals are parsed as numbers, not strings
- Full comparison operator support: ==, !=, <, <=, >, >=
- Comparisons use floating-point semantics to handle both integers and decimals
- Type coercion is strict: comparing a string to a number yields no match
- Zero and negative numbers are fully supported
- The query parser distinguishes '=' (assignment in set) from '==' (equality in find)

These tests ensure all numeric comparison operators work correctly and that
edge cases like zero values are handled properly.


.. _example_find_test_2_1:

Greater than
~~~~~~~~~~~~

Find files where price is greater than 8

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'price>8'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_1``.


.. _example_find_test_2_2:

Greater than or equal
~~~~~~~~~~~~~~~~~~~~~

Find files where price >= 10

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'price>=10'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_2``.


.. _example_find_test_2_3:

Less than
~~~~~~~~~

Find files where price < 5

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'price<5'
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_3``.


.. _example_find_test_2_4:

Less than or equal
~~~~~~~~~~~~~~~~~~

Find files where price <= 5

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'price<=5'
   file2.txt
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_4``.


.. _example_find_test_2_5:

Not equal
~~~~~~~~~

Find files where price is not 10

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'price!=10'
   file2.txt
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_5``.

