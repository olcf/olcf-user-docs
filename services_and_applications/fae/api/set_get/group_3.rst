.. _examples_set_get_group_3:

Boolean Values
==============

Tests storage and retrieval of boolean true/false values.

DESIGN DECISIONS:

- Unquoted 'true' and 'false' are stored as JSON booleans
- Case-insensitive: 'True', 'TRUE', 'true' all become JSON true
- Booleans are distinct from strings: true != "true"
- Useful for flags, toggles, and conditional metadata

Boolean support enables rich query expressions like 'active==true' without
string comparison semantics. The case-insensitivity is a convenience for
users coming from different programming backgrounds.


.. _example_set_get_test_3_1:

Boolean true
~~~~~~~~~~~~

Set and retrieve boolean true

**Set metadata:**

.. code-block:: console

   $ fae "booleans.txt" set 'active=true'

**Get metadata:**

.. code-block:: console

   $ fae "booleans.txt" get "active"
   true

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_1``.


.. _example_set_get_test_3_2:

Boolean false
~~~~~~~~~~~~~

Set and retrieve boolean false

**Set metadata:**

.. code-block:: console

   $ fae "booleans.txt" set 'deleted=false'

**Get metadata:**

.. code-block:: console

   $ fae "booleans.txt" get "deleted"
   false

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_2``.


.. _example_set_get_test_3_3:

Boolean True (capitalized)
~~~~~~~~~~~~~~~~~~~~~~~~~~

Set boolean with capitalized True

**Set metadata:**

.. code-block:: console

   $ fae "booleans.txt" set 'enabled=True'

**Get metadata:**

.. code-block:: console

   $ fae "booleans.txt" get "enabled"
   true

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_3``.


.. _example_set_get_test_3_4:

Boolean False (capitalized)
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Set boolean with capitalized False

**Set metadata:**

.. code-block:: console

   $ fae "booleans.txt" set 'disabled=False'

**Get metadata:**

.. code-block:: console

   $ fae "booleans.txt" get "disabled"
   false

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_4``.

