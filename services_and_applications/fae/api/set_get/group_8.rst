.. _examples_set_get_group_8:

Nested Objects
==============

Tests dot-notation for creating and accessing nested object hierarchies.

DESIGN DECISIONS:

- Dot notation (a.b.c) creates nested object structure automatically
- Setting 'user.name' creates { user: { name: ... } } if user doesn't exist
- Intermediate objects are created as needed (no pre-declaration required)
- No arbitrary depth limit - supports very deep nesting
- Overwriting a nested value preserves sibling keys
- Can retrieve entire subtrees or individual leaf values

Dot notation is the primary ergonomic improvement over raw JSON. Users can
build complex structures incrementally without managing JSON syntax. This
is how most real-world metadata gets created: one property at a time.


.. _example_set_get_test_8_1:

Set nested value with dot notation
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Create nested object structure using dot notation

**Set metadata:**

.. code-block:: console

   $ fae "nested.txt" set 'user.name="Alice"'

**Get metadata:**

.. code-block:: console

   $ fae "nested.txt" get "user.name"
   "Alice"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_1``.


.. _example_set_get_test_8_2:

Deep nesting
~~~~~~~~~~~~

Access deeply nested object

**Get metadata:**

.. code-block:: console

   $ fae "nested.txt" get "user.address"
   {
       "city": "New York",
       "zip": "10001"
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_2``.


.. _example_set_get_test_8_3:

Very deep nesting
~~~~~~~~~~~~~~~~~

Create and access very deeply nested structure

**Set metadata:**

.. code-block:: console

   $ fae "nested.txt" set 'a.b.c.d.e.f="deep"'

**Get metadata:**

.. code-block:: console

   $ fae "nested.txt" get "a.b.c.d.e.f"
   "deep"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_3``.


.. _example_set_get_test_8_4:

Get entire nested structure
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Retrieve complete nested object hierarchy

**Get metadata:**

.. code-block:: console

   $ fae "nested.txt" get "a"
   {
       "b": {
           "c": {
               "d": {
                   "e": {
                       "f": "deep"
                   }
               }
           }
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_4``.


.. _example_set_get_test_8_5:

Overwrite nested value
~~~~~~~~~~~~~~~~~~~~~~

Update existing nested value

**Set metadata:**

.. code-block:: console

   $ fae "nested.txt" set 'user.name="Bob"'

**Get metadata:**

.. code-block:: console

   $ fae "nested.txt" get "user.name"
   "Bob"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_5``.

