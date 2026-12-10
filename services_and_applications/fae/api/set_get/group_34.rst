.. _examples_set_get_group_34:

Slice (Range) Bracket Notation
==============================

Tests retrieving a contiguous range of array elements with [start:end]
slice notation.

DESIGN DECISIONS:

- Slices follow jq / Python semantics: [start:end] is half-open. 'start' is
  included and 'end' is excluded, so nums[1:3] on [1,2,3,4,5] is [2,3].

- Either bound may be omitted: [:end] starts at 0, [start:] runs to the end,
  and [:] returns the whole array.

- Negative bounds count from the end, matching the existing [-1] index
  support: nums[-2:] is the last two elements, nums[1:-1] drops the first
  and last.

- Bounds are clamped, not rejected: an 'end' past the array length is
  treated as the length, and a 'start' past the end yields [].

- A slice whose start is at or beyond its end yields an empty array [].
- A slice always returns an array, even when it selects a single element
  (nums[0:1] is [1], not 1). This keeps the result shape predictable.

- A slice yields an array, so a property path cannot follow it directly:
  people[0:2].name is refused (exit 1) with a hint. Add [] to take the
  property from each element in the range: people[0:2][].name is
  ["alice","bob"].

- Slicing a non-array (an object or scalar) returns nothing and exits
  NOT\_FOUND (3), consistent with groups 33 and 35: bracket forms only
  apply to arrays.


.. _example_set_get_test_34_1:

Basic slice [start:end]
~~~~~~~~~~~~~~~~~~~~~~~

nums[1:3] on [1,2,3,4,5] returns [2,3] (end is exclusive)

**Set metadata:**

.. code-block:: console

   $ fae "slices.txt" set 'nums=[1,2,3,4,5]'

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[1:3]'
   [
       2,
       3
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_1``.


.. _example_set_get_test_34_2:

Slice with omitted start [:end]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nums[:2] returns the first two elements

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[:2]'
   [
       1,
       2
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_2``.


.. _example_set_get_test_34_3:

Slice with omitted end [start:]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nums[2:] returns everything from index 2 onward

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[2:]'
   [
       3,
       4,
       5
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_3``.


.. _example_set_get_test_34_4:

Full slice [:]
~~~~~~~~~~~~~~

nums[:] returns the whole array

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[:]'
   [
       1,
       2,
       3,
       4,
       5
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_4``.


.. _example_set_get_test_34_5:

Negative start [-N:]
~~~~~~~~~~~~~~~~~~~~

nums[-2:] returns the last two elements

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[-2:]'
   [
       4,
       5
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_5``.


.. _example_set_get_test_34_6:

Negative end [start:-N]
~~~~~~~~~~~~~~~~~~~~~~~

nums[1:-1] drops the first and last elements

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[1:-1]'
   [
       2,
       3,
       4
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_6``.


.. _example_set_get_test_34_7:

End beyond array length is clamped
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nums[3:10] returns the available tail rather than erroring

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[3:10]'
   [
       4,
       5
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_7``.


.. _example_set_get_test_34_8:

Start beyond array length yields []
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nums[10:20] returns an empty array

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[10:20]'
   []

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_8``.


.. _example_set_get_test_34_9:

Start at or after end yields []
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nums[3:1] returns an empty array

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[3:1]'
   []

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_9``.


.. _example_set_get_test_34_10:

Single-element slice returns an array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nums[0:1] returns [1], not the bare value 1

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'nums[0:1]'
   [
       1
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_10``.


.. _example_set_get_test_34_11:

Slice with leading-dot path
~~~~~~~~~~~~~~~~~~~~~~~~~~~

.nums[1:3] behaves the same as nums[1:3]

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get '.nums[1:3]'
   [
       2,
       3
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_11``.


.. _example_set_get_test_34_12:

Slice of string array
~~~~~~~~~~~~~~~~~~~~~

Slicing preserves element types

**Set metadata:**

.. code-block:: console

   $ fae "slices.txt" set 'tags=["a","b","c","d"]'

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'tags[1:3]'
   [
       "b",
       "c"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_12``.


.. _example_set_get_test_34_13:

Slice of object array
~~~~~~~~~~~~~~~~~~~~~

Slicing an array of objects returns the whole objects in range

**Set metadata:**

.. code-block:: console

   $ fae "slices.txt" set 'people=[{"name": "alice"}, {"name": "bob"}, {"name": "carol"}]'

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'people[0:2]'
   [
       {
           "name": "alice"
       },
       {
           "name": "bob"
       }
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_13``.


.. _example_set_get_test_34_14:

Slice followed by property path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

people[0:2][].name returns the name of each element in the range

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'people[0:2][].name'
   [
       "alice",
       "bob"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_14``.


.. _example_set_get_test_34_15:

Slice on nested array path
~~~~~~~~~~~~~~~~~~~~~~~~~~

Slices work on arrays nested inside objects

**Set metadata:**

.. code-block:: console

   $ fae "slices.txt" set 'data.series=[10,20,30,40]'

**Get metadata:**

.. code-block:: console

   $ fae "slices.txt" get 'data.series[1:3]'
   [
       20,
       30
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_15``.


.. _example_set_get_test_34_16:

Slice on an object returns nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Slicing a non-array value prints nothing and exits NOT\_FOUND (3), consistent with groups 33 and 35

**Set metadata:**

.. code-block:: console

   $ fae "slices.txt" set 'meta={"k": "v"}'

**Get metadata:**

.. code-block:: console

   $ out=$(fae "slices.txt" get 'meta[0:1]' 2>/dev/null); rc=$?; echo "{\"stdout\": \"$out\", \"exit\": $rc}"
   {"stdout": "", "exit": 3}

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_34_16``.

