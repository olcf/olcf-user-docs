.. _examples_set_get_group_5:

Simple Arrays
=============

Tests storage and retrieval of JSON array values.

DESIGN DECISIONS:

- Arrays use standard JSON syntax: [element1, element2, ...]
- Arrays can contain any JSON type: strings, numbers, booleans, null
- Empty arrays [] are valid
- Mixed-type arrays are allowed (no type homogeneity requirement)
- Single-element arrays are supported
- Nested arrays (arrays of arrays) are supported

Arrays are essential for multi-valued metadata like tags, categories, or
lists of related items. The flexibility to mix types within arrays follows
JSON semantics and supports diverse use cases.


.. _example_set_get_test_5_1:

Array of strings
~~~~~~~~~~~~~~~~

Set and retrieve an array of strings

**Set metadata:**

.. code-block:: console

   $ fae "arrays.txt" set 'colors=["red", "green", "blue"]'

**Get metadata:**

.. code-block:: console

   $ fae "arrays.txt" get "colors"
   [
       "red",
       "green",
       "blue"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_1``.


.. _example_set_get_test_5_2:

Array of numbers
~~~~~~~~~~~~~~~~

Set and retrieve an array of integers

**Set metadata:**

.. code-block:: console

   $ fae "arrays.txt" set 'numbers=[1, 2, 3, 4, 5]'

**Get metadata:**

.. code-block:: console

   $ fae "arrays.txt" get "numbers"
   [
       1,
       2,
       3,
       4,
       5
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_2``.


.. _example_set_get_test_5_3:

Empty array
~~~~~~~~~~~

Set and retrieve an empty array

**Set metadata:**

.. code-block:: console

   $ fae "arrays.txt" set 'empty=[]'

**Get metadata:**

.. code-block:: console

   $ fae "arrays.txt" get "empty"
   []

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_3``.


.. _example_set_get_test_5_4:

Mixed type array
~~~~~~~~~~~~~~~~

Set and retrieve an array with mixed types

**Set metadata:**

.. code-block:: console

   $ fae "arrays.txt" set 'mixed=["text", 42, true, null]'

**Get metadata:**

.. code-block:: console

   $ fae "arrays.txt" get "mixed"
   [
       "text",
       42,
       true,
       null
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_4``.


.. _example_set_get_test_5_5:

Single element array
~~~~~~~~~~~~~~~~~~~~

Set and retrieve a single-element array

**Set metadata:**

.. code-block:: console

   $ fae "arrays.txt" set 'single=["only"]'

**Get metadata:**

.. code-block:: console

   $ fae "arrays.txt" get "single"
   [
       "only"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_5``.


.. _example_set_get_test_5_6:

Nested arrays
~~~~~~~~~~~~~

Set and retrieve nested arrays

**Set metadata:**

.. code-block:: console

   $ fae "arrays.txt" set 'nested=[[1, 2], [3, 4], [5, 6]]'

**Get metadata:**

.. code-block:: console

   $ fae "arrays.txt" get "nested"
   [
       [
           1,
           2
       ],
       [
           3,
           4
       ],
       [
           5,
           6
       ]
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_6``.

