.. _examples_set_get_group_21:

Type Coercion and Preservation
==============================

Tests that data types are correctly inferred and preserved.

DESIGN DECISIONS:

- A value is read as JSON: 8 is a number, true a boolean, "8" a string
- A bare word that is not JSON (hello) is stored as a string, and so is each
  bare word in a list ([a,b] is ["a", "b"])

- A number with a leading zero (00123) is not JSON and not a word: it is
  refused rather than guessed at; quote it ("00123") to store the string

- A key with no value (set 'x') stores null
- Types are preserved through set/get cycles; nothing is converted on
  retrieval

- The shell removes double quotes it is not told to keep, so 'run\_id="8"'
  (single-quoted) stores a string while run\_id="8" stores the number 8

Type fidelity is critical. The difference between 42 (number) and "42"
(string) matters for queries and comparisons. Users control the type
through their input syntax.


.. _example_set_get_test_21_1:

Number stored as number type
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

An unquoted number is stored as a JSON number, and get prints it without quotes

**Set metadata:**

.. code-block:: console

   $ fae f set 'count=8'

**Get metadata:**

.. code-block:: console

   $ fae f get count
   8

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_1``.


.. _example_set_get_test_21_2:

Boolean stored as boolean type
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

true is stored as a JSON boolean, not the string "true"

**Set metadata:**

.. code-block:: console

   $ fae f set 'flag=true'

**Get metadata:**

.. code-block:: console

   $ fae f get flag
   true

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_2``.


.. _example_set_get_test_21_3:

String preserved (zip code)
~~~~~~~~~~~~~~~~~~~~~~~~~~~

A quoted string stays a string even when it looks numeric

**Set metadata:**

.. code-block:: console

   $ fae f set 'zip="00123"'

**Get metadata:**

.. code-block:: console

   $ fae f get zip
   "00123"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_3``.


.. _example_set_get_test_21_4:

A quoted number is stored as a string
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Double quotes inside the single quotes make "8" a string

**Set metadata:**

.. code-block:: console

   $ fae f set 'label="8"'

**Get metadata:**

.. code-block:: console

   $ fae f get label
   "8"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_4``.


.. _example_set_get_test_21_5:

A bare word is stored as a string
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

hello is not JSON, so it is stored as the string "hello"

**Set metadata:**

.. code-block:: console

   $ fae f set 'name=hello'

**Get metadata:**

.. code-block:: console

   $ fae f get name
   "hello"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_5``.


.. _example_set_get_test_21_6:

Bare words in a list are stored as strings
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

[a,b] is stored as the list ["a", "b"]

**Set metadata:**

.. code-block:: console

   $ fae f set 'tags=[a,b]'

**Get metadata:**

.. code-block:: console

   $ fae f get tags
   [
       "a",
       "b"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_6``.


.. _example_set_get_test_21_7:

A number with a leading zero is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

00123 is neither JSON nor a word; set refuses it and exits 1 rather than guess

**Set metadata:**

.. code-block:: console

   $ fae f set 'code=00123' 2>&1; echo "exit=$?"
   ERROR Unparseable metadata expression: '00123'
   ❌ Failed to parse value for key 'code': 00123
      Ensure it is valid JSON. Examples:
        foo.bar="hello"
        my.list=["apple", "banana"]
   Details: Unparseable metadata expression: '00123'
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_7``.


.. _example_set_get_test_21_8:

Quote a leading-zero number to store it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

"00123" is stored as the string, leading zeros kept

**Set metadata:**

.. code-block:: console

   $ fae f set 'code="00123"'

**Get metadata:**

.. code-block:: console

   $ fae f get code
   "00123"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_8``.


.. _example_set_get_test_21_9:

A key with no value stores null
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

set 'x' names the key and gives no value: x is null

**Set metadata:**

.. code-block:: console

   $ fae f set 'x'

**Get metadata:**

.. code-block:: console

   $ fae f get x
   null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_9``.


.. _example_set_get_test_21_10:

Single quotes keep a quoted string
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The shell passes run\_id="8" through intact, so fae stores the string "8"

**Set metadata:**

.. code-block:: console

   $ fae f set 'run_id="8"'

**Get metadata:**

.. code-block:: console

   $ fae f get run_id
   "8"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_10``.


.. _example_set_get_test_21_11:

Without single quotes the shell removes the double quotes
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The shell turns run\_id="8" into run\_id=8 before fae sees it, so fae stores the number 8

**Set metadata:**

.. code-block:: console

   $ fae f set run_id="8"

**Get metadata:**

.. code-block:: console

   $ fae f get run_id
   8

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_21_11``.

