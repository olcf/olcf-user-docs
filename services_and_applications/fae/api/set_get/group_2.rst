.. _examples_set_get_group_2:

Numeric Values
==============

Tests storage and retrieval of numeric data types including integers, floats,
negatives, and special numeric formats.

DESIGN DECISIONS:

- Unquoted numeric literals are stored as JSON numbers, not strings
- Supports positive integers, negative integers, and zero
- Floating-point numbers preserve decimal precision
- Negative floats work correctly
- Large numbers are supported (limited by JSON number precision)
- Scientific notation (1.5e10) is accepted and normalized

This type inference is important: storing '42' without quotes gives you a
number you can do arithmetic on in queries, while '"42"' gives you a string.
Users who need to preserve leading zeros (like zip codes) must use quoted strings.


.. _example_set_get_test_2_1:

Integer value
~~~~~~~~~~~~~

Set and retrieve a positive integer

**Set metadata:**

.. code-block:: console

   $ fae "numbers.txt" set 'count=42'

**Get metadata:**

.. code-block:: console

   $ fae "numbers.txt" get "count"
   42

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_1``.


.. _example_set_get_test_2_2:

Negative integer
~~~~~~~~~~~~~~~~

Set and retrieve a negative integer

**Set metadata:**

.. code-block:: console

   $ fae "numbers.txt" set 'temperature=-10'

**Get metadata:**

.. code-block:: console

   $ fae "numbers.txt" get "temperature"
   -10

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_2``.


.. _example_set_get_test_2_3:

Zero value
~~~~~~~~~~

Set and retrieve zero

**Set metadata:**

.. code-block:: console

   $ fae "numbers.txt" set 'zero=0'

**Get metadata:**

.. code-block:: console

   $ fae "numbers.txt" get "zero"
   0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_3``.


.. _example_set_get_test_2_4:

Float value
~~~~~~~~~~~

Set and retrieve a floating point number

**Set metadata:**

.. code-block:: console

   $ fae "numbers.txt" set 'price=19.99'

**Get metadata:**

.. code-block:: console

   $ fae "numbers.txt" get "price"
   19.99

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_4``.


.. _example_set_get_test_2_5:

Negative float
~~~~~~~~~~~~~~

Set and retrieve a negative float

**Set metadata:**

.. code-block:: console

   $ fae "numbers.txt" set 'loss=-123.45'

**Get metadata:**

.. code-block:: console

   $ fae "numbers.txt" get "loss"
   -123.45

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_5``.


.. _example_set_get_test_2_6:

Large number
~~~~~~~~~~~~

Set and retrieve a large integer

**Set metadata:**

.. code-block:: console

   $ fae "numbers.txt" set 'big=9999999999'

**Get metadata:**

.. code-block:: console

   $ fae "numbers.txt" get "big"
   9999999999

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_6``.


.. _example_set_get_test_2_7:

Scientific notation
~~~~~~~~~~~~~~~~~~~

Set and retrieve a number in scientific notation

**Get metadata:**

.. code-block:: console

   $ fae "numbers.txt" get "scientific"
   15000000000

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_7``.

