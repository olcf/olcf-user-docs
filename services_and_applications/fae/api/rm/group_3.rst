.. _examples_rm_group_3:

Remove from Arrays of Objects
=============================

Tests removal operations on arrays that contain objects as elements.

DESIGN DECISIONS:

- Can remove an entire object from the array: .users[1]
- Can remove a property from an object inside the array: .users[0].email
- Path syntax composes: .arrayName[index].propertyName
- Removing a property from one object doesn't affect other objects
- Arrays nested inside objects inside arrays work: .team.members[0]
- Sibling properties in the same object are preserved

This is a common pattern: collections of entities where you need to either
remove an entity entirely or update a specific entity by removing one of
its properties. The path syntax makes both operations intuitive.


.. _example_rm_test_3_1:

Remove object from array by index
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove an entire object from an array of objects

**Set metadata:**

.. code-block:: console

   $ fae arrays.txt set '.users=[{"name": "Alice"}, {"name": "Bob"}, {"name": "Charlie"}]'

**Remove metadata:**

.. code-block:: console

   $ fae arrays.txt rm '.users[1]'

**Command:**

.. code-block:: console

   $ fae arrays.txt get
   {
       "users": [
           {
               "name": "Alice"
           },
           {
               "name": "Charlie"
           }
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_1``.


.. _example_rm_test_3_2:

Remove property from object in array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove a specific property from an object that is inside an array

**Set metadata:**

.. code-block:: console

   $ fae arrays.txt set '.people=[{"name": "Alice", "age": 30}, {"name": "Bob", "age": 25}]'

**Remove metadata:**

.. code-block:: console

   $ fae arrays.txt rm '.people[0].age'

**Command:**

.. code-block:: console

   $ fae arrays.txt get
   {
       "people": [
           {
               "name": "Alice"
           },
           {
               "name": "Bob",
               "age": 25
           }
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_2``.


.. _example_rm_test_3_3:

Remove from nested array in object
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove element from array that is nested inside an object

**Set metadata:**

.. code-block:: console

   $ fae arrays.txt set '.team.members=["Alice", "Bob", "Charlie"]'

**Set metadata:**

.. code-block:: console

   $ fae arrays.txt set '.team.name="Alpha"'

**Remove metadata:**

.. code-block:: console

   $ fae arrays.txt rm '.team.members[1]'

**Command:**

.. code-block:: console

   $ fae arrays.txt get
   {
       "team": {
           "members": [
               "Alice",
               "Charlie"
           ],
           "name": "Alpha"
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_3``.

