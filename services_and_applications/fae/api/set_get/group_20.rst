.. _examples_set_get_group_20:

Error Handling
==============

Tests behavior when operations fail or encounter invalid input.

DESIGN DECISIONS:

- Getting a key that does not exist prints nothing and exits 3 (NOT\_FOUND)
- Getting from a file with no metadata prints nothing and exits 3
- An out-of-bounds array index prints nothing and exits 3
- With -v, get names the missing key on stderr; stdout stays empty
- A key that is stored with the value null prints null and exits 0, so a
  stored null and a missing key can be told apart

- Invalid JSON syntax produces a clear error message and exits 1

A miss is not a crash, but it is not success either: exit 3 says the value
is not there. A script run with set -e stops on exit 3, so a script that
reads a key that may be absent must handle it, for example
'fae FILE get KEY || [ $? -eq 3 ]', or test the exit status to decide
what to do.


.. _example_set_get_test_20_1:

Get non-existent key
~~~~~~~~~~~~~~~~~~~~

Attempt to get a key that doesn't exist

**Get metadata:**

.. code-block:: console

   $ fae "errors.txt" get "nonexistent" 2>&1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_1``.


.. _example_set_get_test_20_2:

Invalid JSON syntax
~~~~~~~~~~~~~~~~~~~

Attempt to set invalid JSON

**Set metadata:**

.. code-block:: console

   $ fae "errors.txt" set 'invalid json {{{{' 2>&1
   ERROR Unrecognized assignment syntax, missing ':' or '=' followed by value in invalid json {{{{

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_2``.


.. _example_set_get_test_20_3:

Get from empty metadata
~~~~~~~~~~~~~~~~~~~~~~~

Get from file with no metadata set

**Get metadata:**

.. code-block:: console

   $ fae "no_metadata.txt" get 2>&1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_3``.


.. _example_set_get_test_20_4:

Array out of bounds
~~~~~~~~~~~~~~~~~~~

Access array index beyond array length

**Get metadata:**

.. code-block:: console

   $ fae "errors.txt" get "arr[100]" 2>&1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_4``.

