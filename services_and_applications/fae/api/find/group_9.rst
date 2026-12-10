.. _examples_find_group_9:

Edge Cases
==========

Tests boundary conditions and special values that might cause issues in a naive
implementation. These ensure robustness across unusual but valid inputs.

DESIGN DECISIONS:

- Strings with spaces are supported when properly quoted in the query
- Zero (0) is a valid numeric value, distinct from null/missing
- Negative numbers are fully supported in comparisons
- Boolean true/false are first-class values (JSON booleans, not strings)
- Single file queries work identically to multi-file queries
- Empty result sets are valid outcomes, not errors

These edge cases often reveal parser bugs, type coercion issues, or off-by-one
errors. A robust query system must handle all valid JSON values correctly.


.. _example_find_test_9_1:

Query with spaces
~~~~~~~~~~~~~~~~~

String values can contain spaces when properly quoted

**Find files:**

.. code-block:: console

   $ fae "file1.txt" find 'description=="a red apple"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_1``.


.. _example_find_test_9_2:

Query for zero
~~~~~~~~~~~~~~

Numeric comparison works correctly with zero value

**Find files:**

.. code-block:: console

   $ fae "file1.txt" find 'quantity==0'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_2``.


.. _example_find_test_9_3:

Query for negative
~~~~~~~~~~~~~~~~~~

Numeric comparison works with negative values

**Find files:**

.. code-block:: console

   $ fae "file2.txt" find 'discount<0'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_3``.


.. _example_find_test_9_4:

Boolean true
~~~~~~~~~~~~

Query for boolean true value

**Find files:**

.. code-block:: console

   $ fae "file1.txt" find 'organic==true'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_4``.


.. _example_find_test_9_5:

Boolean false
~~~~~~~~~~~~~

Query for boolean false value

**Find files:**

.. code-block:: console

   $ fae "file2.txt" find 'organic==false'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_5``.


.. _example_find_test_9_6:

Single file match
~~~~~~~~~~~~~~~~~

Search single explicit file that matches

**Find files:**

.. code-block:: console

   $ fae "file1.txt" find 'name=="apple"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_6``.


.. _example_find_test_9_7:

Single file no match
~~~~~~~~~~~~~~~~~~~~

Search single explicit file that doesn't match returns empty

**Find files:**

.. code-block:: console

   $ fae "file1.txt" find 'name=="banana"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_7``.

