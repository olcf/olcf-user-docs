.. _examples_find_group_3:

Nested Key Queries
==================

Tests the ability to query nested object properties using dot notation. This
enables hierarchical metadata organization without flattening the structure.

DESIGN DECISIONS:

- Dot notation (parent.child.grandchild) accesses nested JSON object properties
- Arbitrary nesting depth is supported
- If any intermediate key is missing, the query returns no match (no null propagation)
- Dot notation works with all comparison operators, not just equality
- The same dot notation is used for both 'set' and 'find' commands for consistency

This feature allows users to organize metadata logically (e.g., details.color,
stats.sales.q1) while still enabling efficient queries on any level of the
hierarchy.


.. _example_find_test_3_1:

Nested key string equality
~~~~~~~~~~~~~~~~~~~~~~~~~~

Query nested object property details.color

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'details.color=="red"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_1``.


.. _example_find_test_3_2:

Nested key numeric comparison
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Find files where nested details.weight > 100

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'details.weight>100'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_2``.


.. _example_find_test_3_3:

Nested key different value
~~~~~~~~~~~~~~~~~~~~~~~~~~

Query for details.color equals yellow

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'details.color=="yellow"'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_3``.

