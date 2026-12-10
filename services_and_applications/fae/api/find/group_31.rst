.. _examples_find_group_31:

A number and a string are different values
==========================================

Tests that find compares values with their JSON types.

DESIGN DECISIONS:

- 450 (a number) and "450" (a string) are different values: neither
  matches the other, in either direction

- A query matches a number only when written as a number, and a string only
  when written as a string, exactly as the value was stored

- A query that matches nothing prints nothing

Values are stored with the type they were set with (see set\_get group 21),
and find never converts between types, so how a value was set decides how it
must be searched for.


.. _example_find_test_31_1:

A number matches a number
~~~~~~~~~~~~~~~~~~~~~~~~~

n is stored as the number 450, and n == 450 finds the file

**Set metadata:**

.. code-block:: console

   $ fae f set 'n=450'

**Find files:**

.. code-block:: console

   $ fae f find 'n == 450'
   f

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_31_1``.


.. _example_find_test_31_2:

A number does not match a string
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

n is the number 450, so n == "450" (a string) matches nothing

**Find files:**

.. code-block:: console

   $ fae f find 'n == "450"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_31_2``.


.. _example_find_test_31_3:

A string does not match a number
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

s is stored as the string "450", so s == 450 (a number) matches nothing

**Set metadata:**

.. code-block:: console

   $ fae f set 's="450"'

**Find files:**

.. code-block:: console

   $ fae f find 's == 450'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_31_3``.


.. _example_find_test_31_4:

A string matches a string
~~~~~~~~~~~~~~~~~~~~~~~~~

s == "450" finds the file

**Find files:**

.. code-block:: console

   $ fae f find 's == "450"'
   f

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_31_4``.

