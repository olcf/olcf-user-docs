.. _examples_rm_group_1:

Remove Array Elements by Index
==============================

Tests removing array elements by specifying their numeric index position.

DESIGN DECISIONS:

- Zero-based indexing: [0] is the first element
- Positive indices work from the start: [0], [1], [2]...
- Negative indices work from the end: [-1] is last, [-2] is second-to-last
- After removal, remaining elements shift down to fill the gap
- Sequential removals must account for index shifting
- Removing the only element leaves an empty array []
- Out-of-bounds indices produce an error (tested in error handling)
- Paths use dot notation with bracket indices: .array[0]

Index-based removal is precise: you know exactly which element position
you're removing. However, users must be aware that subsequent indices
shift after each removal operation.


.. _example_rm_test_1_1:

Remove first array element [0]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove the first element from a simple array using index [0]

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.colors=["red", "green", "blue"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.colors[0]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "colors": [
           "green",
           "blue"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_1``.


.. _example_rm_test_1_2:

Remove last array element [2]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove the last element from an array using its index

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.colors=["red", "green", "blue"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.colors[2]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "colors": [
           "red",
           "green"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_2``.


.. _example_rm_test_1_3:

Remove middle array element [1]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove an element from the middle of an array

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.colors=["red", "green", "blue"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.colors[1]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "colors": [
           "red",
           "blue"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_3``.


.. _example_rm_test_1_4:

Remove multiple elements (indices shift)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

After removing [0], the array shifts so removing [1] removes what was [2]

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.my.favorite.color=["green", "red", "yellow"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.my.favorite.color[0]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.my.favorite.color[1]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "my": {
           "favorite": {
               "color": [
                   "red"
               ]
           }
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_4``.


.. _example_rm_test_1_5:

Remove element using negative index [-1]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Will remove an item from the end of the array.

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.items=["a", "b", "c", "d"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.items[-1]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "items": [
           "a",
           "b",
           "c"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_5``.


.. _example_rm_test_1_6:

Remove element further from the end of an array using negative index [-2]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Will remove an item from the array and indexing backwards.

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.items=["a", "b", "c", "d"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.items[-2]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "items": [
           "a",
           "b",
           "d"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_6``.


.. _example_rm_test_1_7:

Remove only element leaves empty array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Removing the only element from an array should leave an empty array

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.single=["only"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.single[0]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "single": []
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_7``.

