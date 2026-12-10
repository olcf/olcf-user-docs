.. _examples_rm_group_7:

Error Handling
==============

Tests error conditions and failure modes for the rm command.

DESIGN DECISIONS:

- Removing a non-existent key produces an error with 'Key not found'
- Out-of-bounds array indices produce an error with 'Invalid list index'
- Non-existent nested paths produce an error with 'Key not found'
- Error messages are informative and help users diagnose the problem
- Failed operations don't corrupt existing data
- The file's metadata remains unchanged on error

Proper error handling prevents silent failures. Users need to know when
an operation didn't succeed and why, especially in scripts where a failed
removal might indicate a logic error or changed data structure.


.. _example_rm_test_7_1:

Remove non-existent key fails
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Attempting to remove a key that doesn't exist should fail

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.name="apple"'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.nonexistent' 2>&1; echo "exit=$?"
   ERROR Key not found: nonexistent
   exit=1

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "name": "apple"
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_1``.


.. _example_rm_test_7_2:

Out-of-bounds index fails
~~~~~~~~~~~~~~~~~~~~~~~~~

Attempting to remove at index beyond array length should fail

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.items=["a", "b"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.items[10]' 2>&1; echo "exit=$?"
   ERROR Invalid list index: attempt to remove index 10 from ['a', 'b'] which is of length 2
   exit=1

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "items": [
           "a",
           "b"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_2``.


.. _example_rm_test_7_3:

Non-existent nested path fails
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Attempting to remove from a path that doesn't exist should fail

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.a.b="value"'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.a.x.y' 2>&1; echo "exit=$?"
   ERROR Key not found: x
   exit=1

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "a": {
           "b": "value"
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_3``.


.. _example_rm_test_7_4:

Numeric dot notation fails
~~~~~~~~~~~~~~~~~~~~~~~~~~

Using .array.0 instead of .array[0] should fail with helpful message

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.numbers=[1, 2, 3]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.numbers.0' 2>&1; echo "exit=$?"
   ERROR Invalid path: numeric key '.0' must use bracket notation '[0]'
   exit=1

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "numbers": [
           1,
           2,
           3
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_4``.

