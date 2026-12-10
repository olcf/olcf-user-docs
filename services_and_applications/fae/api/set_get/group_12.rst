.. _examples_set_get_group_12:

Key Names with Special Characters
=================================

Tests handling of key names that contain special characters or don't
follow typical identifier rules.

DESIGN DECISIONS:

- Underscores in key names work with dot notation: first\_name
- Hyphens in key names need a quoted segment (.last-name) or JSON
  object syntax

- Keys starting with numbers require quoted JSON syntax
- Keys containing dots need a quoted segment (.dotted.key) or JSON
  object syntax; there is no [key] bracket form

- Any valid JSON string can be a key name

The dot notation has limitations: it assumes keys are valid identifiers.
For keys with special characters, users must use a quoted segment
(.last-name) or JSON object syntax. This tradeoff keeps the common case simple while still
supporting all valid JSON.


.. _example_set_get_test_12_1:

Key with underscore
~~~~~~~~~~~~~~~~~~~

Use underscore in key name

**Set metadata:**

.. code-block:: console

   $ fae "special_keys.txt" set 'first_name="John"'

**Get metadata:**

.. code-block:: console

   $ fae "special_keys.txt" get "first_name"
   "John"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_1``.


.. _example_set_get_test_12_2:

Key with hyphen
~~~~~~~~~~~~~~~

Use hyphen in key name (requires quotes)

**Set metadata:**

.. code-block:: console

   $ fae "special_keys.txt" set '{ "last-name": "Doe" }'

**Command:**

.. code-block:: console

   $ fae "special_keys.txt" get
   {
       "first_name": "John",
       "last-name": "Doe"
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_2``.


.. _example_set_get_test_12_3:

Key starting with number
~~~~~~~~~~~~~~~~~~~~~~~~

Use number at start of key name (requires quotes)

**Set metadata:**

.. code-block:: console

   $ fae "special_keys.txt" set '{ "123key": "value" }'

**Command:**

.. code-block:: console

   $ fae "special_keys.txt" get
   {
       "first_name": "John",
       "last-name": "Doe",
       "123key": "value"
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_3``.


.. _example_set_get_test_12_4:

Key with dots
~~~~~~~~~~~~~

Use dots in key name (needs a quoted segment such as ."dotted.key" or JSON object syntax)

**Set metadata:**

.. code-block:: console

   $ fae "special_keys.txt" set '{ "dotted.key": "value" }'

**Command:**

.. code-block:: console

   $ fae "special_keys.txt" get
   {
       "first_name": "John",
       "last-name": "Doe",
       "123key": "value",
       "dotted.key": "value"
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_4``.

