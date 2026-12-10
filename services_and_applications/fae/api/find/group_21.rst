.. _examples_find_group_21:

Deep Nested Persistence
=======================

Tests metadata persistence with deeply nested directory structures. This verifies
that the persistence mechanism scales to arbitrary directory depths.

DESIGN DECISIONS:

- No limit on directory nesting depth for metadata storage
- Removing intermediate directories preserves all nested metadata
- Paths are stored relative to the .fae repository root
- Deep paths don't impact query performance significantly
- Structure removal (rm -rf on a middle directory) preserves everything

This ensures fae works correctly with real-world deep directory structures like
node\_modules, nested package hierarchies, or deep organizational structures.


.. _example_find_test_21_1:

Find deep category
~~~~~~~~~~~~~~~~~~

Find files at deepest nesting levels

**Find files:**

.. code-block:: console

   $ fae "deep_nest_test" -r find 'category=="deep"'
   deep_nest_test/a/b/c/d/level4.txt
   deep_nest_test/a/b/c/d/e/level5.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_1``.


.. _example_find_test_21_2:

Find by depth range
~~~~~~~~~~~~~~~~~~~

Find files within specific depth range

**Find files:**

.. code-block:: console

   $ fae "deep_nest_test" -r find 'depth>=3 and depth<=4'
   deep_nest_test/a/b/c/level3.txt
   deep_nest_test/a/b/c/d/level4.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_2``.


.. _example_find_test_21_4:

Deep removal persists
~~~~~~~~~~~~~~~~~~~~~

All metadata persists after removing middle of tree

**Find files:**

.. code-block:: console

   $ fae "deep_nest_test" -r find 'depth>=0'
   deep_nest_test/root.txt
   deep_nest_test/a/level1.txt
   deep_nest_test/a/b/level2.txt
   deep_nest_test/a/b/c/level3.txt
   deep_nest_test/a/b/c/d/level4.txt
   deep_nest_test/a/b/c/d/e/level5.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_4``.

