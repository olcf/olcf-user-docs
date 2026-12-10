.. _examples_find_group_12:

Deep Nesting Queries
====================

Tests queries against deeply nested object structures (3+ levels). This verifies
that the dot notation scales to complex hierarchical metadata.

DESIGN DECISIONS:

- No artificial limit on nesting depth
- Each dot-separated segment navigates one level into the object
- All intermediate objects must exist for the query to match
- Deep nesting works with all comparison operators
- Performance should remain reasonable even with deep paths

Real-world metadata often has logical hierarchies: config.database.connection.timeout,
metrics.performance.cpu.average, etc. The query language must handle these naturally.


.. _example_find_test_12_1:

Deep nesting query
~~~~~~~~~~~~~~~~~~

Query deeply nested object path with multiple levels

**Find files:**

.. code-block:: console

   $ fae "file1.txt" find 'level1.level2.level3.value=="deep"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_1``.


.. _example_find_test_12_2:

Deep nesting numeric
~~~~~~~~~~~~~~~~~~~~

Numeric comparison on deeply nested property

**Find files:**

.. code-block:: console

   $ fae "file1.txt" find 'stats.sales.q1.total>=1000'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_2``.

