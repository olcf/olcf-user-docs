.. _examples_rm_group_5:

Complex Nested Structures
=========================

Tests removal operations on deeply nested and complex data structures.

DESIGN DECISIONS:

- Deeply nested arrays (.config.settings.themes[0]) are accessible
- Multiple removal operations on the same file work correctly
- Each removal is independent - no side effects on unrelated paths
- Sibling data at any nesting level is preserved
- The order of operations matters for index-based removals
- Complex structures maintain integrity through multiple edits

Real-world metadata often has complex nesting: a project config might have
settings containing arrays of themes, with counts and flags alongside.
These tests ensure that surgical edits to one part don't corrupt another.


.. _example_rm_test_5_1:

Remove from deeply nested array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove element from array that is deeply nested in object hierarchy

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.config.settings.themes=["dark", "light", "auto"]'

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.config.settings.version=2'

**Remove metadata:**

.. code-block:: console

   $ fae nested.txt rm '.config.settings.themes[0]'

**Command:**

.. code-block:: console

   $ fae nested.txt get
   {
       "config": {
           "settings": {
               "themes": [
                   "light",
                   "auto"
               ],
               "version": 2
           }
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_1``.


.. _example_rm_test_5_2:

Multiple removals from same structure
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Perform multiple rm operations on the same nested structure

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.data.items=["a", "b", "c"]'

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.data.count=3'

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.data.active=true'

**Remove metadata:**

.. code-block:: console

   $ fae nested.txt rm '.data.items[1]'

**Remove metadata:**

.. code-block:: console

   $ fae nested.txt rm '.data.count'

**Command:**

.. code-block:: console

   $ fae nested.txt get
   {
       "data": {
           "items": [
               "a",
               "c"
           ],
           "active": true
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_2``.


.. _example_rm_test_5_3:

Remove preserves sibling data
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Removing one key should not affect sibling keys

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.user.profile.name="John"'

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.user.profile.email="john@example.com"'

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.user.settings.notify=true'

**Remove metadata:**

.. code-block:: console

   $ fae nested.txt rm '.user.profile.email'

**Command:**

.. code-block:: console

   $ fae nested.txt get
   {
       "user": {
           "profile": {
               "name": "John"
           },
           "settings": {
               "notify": true
           }
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_3``.

