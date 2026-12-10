.. _examples_set_get_group_4:

Null Values
===========

Tests storage and retrieval of null/None values.

DESIGN DECISIONS:

- Unquoted 'null' is stored as JSON null
- Python-style 'None' is accepted and converts to JSON null
- Null is distinct from empty string, missing key, and zero
- Null represents 'explicitly no value' vs. 'not set'

Null support is important for representing optional metadata where the
absence of a value is semantically meaningful. A photo's 'deleted\_at'
being null means it hasn't been deleted, which is different from the
key not existing at all.


.. _example_set_get_test_4_1:

Null value
~~~~~~~~~~

Set and retrieve null value

**Set metadata:**

.. code-block:: console

   $ fae "nulls.txt" set 'nothing=null'

**Get metadata:**

.. code-block:: console

   $ fae "nulls.txt" get "nothing"
   null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_1``.


.. _example_set_get_test_4_2:

None value (Python style)
~~~~~~~~~~~~~~~~~~~~~~~~~

Set None value (converts to null)

**Set metadata:**

.. code-block:: console

   $ fae "nulls.txt" set 'none=None'

**Get metadata:**

.. code-block:: console

   $ fae "nulls.txt" get "none"
   null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_2``.

