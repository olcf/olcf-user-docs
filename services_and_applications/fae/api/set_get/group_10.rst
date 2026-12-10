.. _examples_set_get_group_10:

Objects in Arrays
=================

Tests arrays containing object elements and accessing their properties.

DESIGN DECISIONS:

- Arrays can contain objects as elements
- Access object at index: arr[0] returns the object
- Access property of indexed object: arr[0].name
- Can modify properties of objects within arrays
- Can add new objects to arrays by index
- Path syntax: arrayName[index].propertyName

This pattern is common for collections of entities: people[], items[],
records[]. Being able to navigate into specific records by index and
then access their properties makes structured metadata highly accessible.


.. _example_set_get_test_10_1:

Array of objects
~~~~~~~~~~~~~~~~

Set and retrieve an array of objects

**Set metadata:**

.. code-block:: console

   $ fae "objects_in_arrays.txt" set 'people=[{"name": "Alice", "age": 30}, {"name": "Bob", "age": 25}]'

**Get metadata:**

.. code-block:: console

   $ fae "objects_in_arrays.txt" get "people"
   [
       {
           "name": "Alice",
           "age": 30
       },
       {
           "name": "Bob",
           "age": 25
       }
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_1``.


.. _example_set_get_test_10_2:

Access object in array
~~~~~~~~~~~~~~~~~~~~~~

Access entire object at specific array index

**Get metadata:**

.. code-block:: console

   $ fae "objects_in_arrays.txt" get "people[0]"
   {
       "name": "Alice",
       "age": 30
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_2``.


.. _example_set_get_test_10_3:

Access property of object in array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Access specific property of object in array

**Get metadata:**

.. code-block:: console

   $ fae "objects_in_arrays.txt" get "people[0].name"
   "Alice"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_3``.


.. _example_set_get_test_10_4:

Set property of object in array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Modify property of object at specific array index

**Set metadata:**

.. code-block:: console

   $ fae "objects_in_arrays.txt" set 'people[1].age=26'

**Get metadata:**

.. code-block:: console

   $ fae "objects_in_arrays.txt" get "people[1].age"
   26

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_4``.


.. _example_set_get_test_10_5:

Add new object to array
~~~~~~~~~~~~~~~~~~~~~~~

Append new object to array

**Set metadata:**

.. code-block:: console

   $ fae "objects_in_arrays.txt" set 'people[2]={"name": "Charlie", "age": 35}'

**Get metadata:**

.. code-block:: console

   $ fae "objects_in_arrays.txt" get "people[2].name"
   "Charlie"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_5``.

