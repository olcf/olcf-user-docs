.. _examples_set_get_group_6:

Array Index Operations
======================

Tests accessing and modifying individual array elements by index.

DESIGN DECISIONS:

- Zero-based indexing: [0] is the first element
- Positive indices count from the start: [0], [1], [2]...
- Negative indices count from the end: [-1] is last, [-2] is second-to-last
- Setting by index updates that specific element in place
- Setting an index one past the end appends to the array
- Index syntax works in both get and set operations

Negative indexing is a powerful feature borrowed from Python. It makes
accessing 'the last element' trivial without knowing array length.


.. _example_set_get_test_6_1:

Get first element [0]
~~~~~~~~~~~~~~~~~~~~~

Access first array element using index 0

**Get metadata:**

.. code-block:: console

   $ fae "array_index.txt" get "items[0]"
   "a"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_1``.


.. _example_set_get_test_6_2:

Get middle element [2]
~~~~~~~~~~~~~~~~~~~~~~

Access middle array element using index 2

**Get metadata:**

.. code-block:: console

   $ fae "array_index.txt" get "items[2]"
   "c"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_2``.


.. _example_set_get_test_6_3:

Get last element [4]
~~~~~~~~~~~~~~~~~~~~

Access last array element by explicit index

**Get metadata:**

.. code-block:: console

   $ fae "array_index.txt" get "items[4]"
   "e"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_3``.


.. _example_set_get_test_6_4:

Negative index [-1]
~~~~~~~~~~~~~~~~~~~

Access last element using negative index -1

**Get metadata:**

.. code-block:: console

   $ fae "array_index.txt" get "items[-1]"
   "e"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_4``.


.. _example_set_get_test_6_5:

Negative index [-2]
~~~~~~~~~~~~~~~~~~~

Access second-to-last element using negative index -2

**Get metadata:**

.. code-block:: console

   $ fae "array_index.txt" get "items[-2]"
   "d"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_5``.


.. _example_set_get_test_6_6:

Set element by index
~~~~~~~~~~~~~~~~~~~~

Modify array element at specific index

**Set metadata:**

.. code-block:: console

   $ fae "array_index.txt" set 'items[1]="B"'

**Get metadata:**

.. code-block:: console

   $ fae "array_index.txt" get "items[1]"
   "B"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_6``.


.. _example_set_get_test_6_7:

Append to array
~~~~~~~~~~~~~~~

Add element to array at new index

**Set metadata:**

.. code-block:: console

   $ fae "array_index.txt" set 'items[5]="f"'

**Get metadata:**

.. code-block:: console

   $ fae "array_index.txt" get "items"
   [
       "a",
       "B",
       "c",
       "d",
       "e",
       "f"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_7``.

