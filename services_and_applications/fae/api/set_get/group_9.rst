.. _examples_set_get_group_9:

Arrays in Objects
=================

Tests combining dot notation with array values inside nested objects.

DESIGN DECISIONS:

- Arrays can be assigned to any object property using dot notation
- Array indexing works through dot notation: obj.arr[0]
- Can modify individual elements within nested arrays
- Can append to arrays nested within objects
- Dot notation and bracket notation compose seamlessly

This composition is powerful: 'user.tags[0]' navigates into the user object,
then into its tags array, then to the first element. The path syntax is
consistent whether you're reading or writing.


.. _example_set_get_test_9_1:

Object with array property
~~~~~~~~~~~~~~~~~~~~~~~~~~

Set array as property of nested object

**Set metadata:**

.. code-block:: console

   $ fae "arrays_in_objects.txt" set 'user.tags=["admin", "active"]'

**Get metadata:**

.. code-block:: console

   $ fae "arrays_in_objects.txt" get "user.tags"
   [
       "admin",
       "active"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_1``.


.. _example_set_get_test_9_2:

Access array element in object
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Access specific element of array within object

**Get metadata:**

.. code-block:: console

   $ fae "arrays_in_objects.txt" get "user.tags[0]"
   "admin"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_2``.


.. _example_set_get_test_9_3:

Set array element in object
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Modify specific element of array within object

**Set metadata:**

.. code-block:: console

   $ fae "arrays_in_objects.txt" set 'user.tags[1]="inactive"'

**Get metadata:**

.. code-block:: console

   $ fae "arrays_in_objects.txt" get "user.tags[1]"
   "inactive"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_3``.


.. _example_set_get_test_9_4:

Add to array in object
~~~~~~~~~~~~~~~~~~~~~~

Append element to array within object

**Set metadata:**

.. code-block:: console

   $ fae "arrays_in_objects.txt" set 'user.tags[2]="verified"'

**Get metadata:**

.. code-block:: console

   $ fae "arrays_in_objects.txt" get "user.tags"
   [
       "admin",
       "inactive",
       "verified"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_4``.

