.. _examples_set_get_group_7:

Simple Objects
==============

Tests storage and retrieval of JSON object values.

DESIGN DECISIONS:

- Objects use standard JSON syntax: { "key": value, ... }
- Object keys must be strings (quoted in JSON literals)
- Setting a JSON object assigns each leaf it names; keys it does not name
  are kept (use rm to delete them)

- Naming a key directly (KEY='{...}') replaces that key's value
- Individual properties can be accessed with key names
- Empty objects {} are valid
- Objects can be arbitrarily nested

Objects provide structured metadata organization. A file can have related
metadata grouped logically: { "author": {...}, "dates": {...} }.


.. _example_set_get_test_7_1:

Simple object
~~~~~~~~~~~~~

Set and retrieve a simple JSON object

**Set metadata:**

.. code-block:: console

   $ fae "objects.txt" set '{ "name": "John", "age": 30 }'

**Command:**

.. code-block:: console

   $ fae "objects.txt" get
   {
       "name": "John",
       "age": 30
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_1``.


.. _example_set_get_test_7_2:

Get object property
~~~~~~~~~~~~~~~~~~~

Retrieve a specific property from object

**Get metadata:**

.. code-block:: console

   $ fae "objects.txt" get "name"
   "John"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_2``.


.. _example_set_get_test_7_3:

Empty object
~~~~~~~~~~~~

Set and retrieve an empty object

**Set metadata:**

.. code-block:: console

   $ fae "empty_obj.txt" set '{}'

**Command:**

.. code-block:: console

   $ fae "empty_obj.txt" get
   {}

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_3``.

