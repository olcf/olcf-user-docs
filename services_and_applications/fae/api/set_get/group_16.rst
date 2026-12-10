.. _examples_set_get_group_16:

Partial/Sparse Updates
======================

Tests that updating one property doesn't affect other properties.

DESIGN DECISIONS:

- Setting a key=value only affects that specific key
- Other keys at the same level are preserved
- Adding a new key doesn't remove existing keys
- Nested updates preserve sibling properties
- This is a 'merge' semantic, not a 'replace' semantic for dot notation

This behavior is critical for incremental metadata building. Users can
add properties one at a time without worrying about losing previous work.
Setting a whole JSON object merges the same way: each leaf it names is
assigned and keys it does not name are kept (use rm to delete them). Only
naming a key directly (KEY='{...}') replaces that key's whole value.


.. _example_set_get_test_16_1:

Initial structure
~~~~~~~~~~~~~~~~~

Set initial object structure

**Set metadata:**

.. code-block:: console

   $ fae "updates.txt" set '{"a": 1, "b": 2, "c": 3}'

**Command:**

.. code-block:: console

   $ fae "updates.txt" get
   {
       "a": 1,
       "b": 2,
       "c": 3
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_1``.


.. _example_set_get_test_16_2:

Update preserves other properties
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Update single property without affecting others

**Set metadata:**

.. code-block:: console

   $ fae "updates.txt" set 'b=20'

**Command:**

.. code-block:: console

   $ fae "updates.txt" get
   {
       "a": 1,
       "b": 20,
       "c": 3
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_2``.


.. _example_set_get_test_16_3:

Add property preserves existing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Add new property without affecting existing ones

**Set metadata:**

.. code-block:: console

   $ fae "updates.txt" set 'd=4'

**Command:**

.. code-block:: console

   $ fae "updates.txt" get
   {
       "a": 1,
       "b": 20,
       "c": 3,
       "d": 4
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_3``.


.. _example_set_get_test_16_4:

Nested update preserves siblings
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Update nested property without affecting siblings

**Set metadata:**

.. code-block:: console

   $ fae "nested_update.txt" set 'parent.child1="ONE"'

**Get metadata:**

.. code-block:: console

   $ fae "nested_update.txt" get "parent"
   {
       "child1": "ONE",
       "child2": "two"
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_4``.

