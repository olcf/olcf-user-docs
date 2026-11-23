.. _examples_set_get_group_33:

Bracket Notation Required for Arrays
====================================

Tests that array elements can only be reached with [N] bracket notation, and
that plain dot notation does NOT silently descend into an array.

Given metadata { "people": [ { "name": "bob" } ] }:

DESIGN DECISIONS:

- 'get .people.name' must print nothing. 'people' is an array, not an
  object, so the segment 'name' has no meaning on it. Dot notation must not
  implicitly iterate or index into arrays; doing so would hide the real
  shape of the data from the user and make '.people.name' ambiguous when
  the array holds more than one element.

- 'get .people[0].name' is the correct way to reach the value and must
  return "bob".

- '.people.name' prints nothing and exits 3 (NOT\_FOUND), like any missing
  key (group 35).


.. _example_set_get_test_33_1:

Dot notation does not index into array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With people=[{"name": "bob"}], 'get .people.name' prints nothing and exits 3 because 'people' is an array and no bracket index was given

**Set metadata:**

.. code-block:: console

   $ fae "bracket_notation.txt" set 'people=[{"name": "bob"}]'

**Get metadata:**

.. code-block:: console

   $ fae "bracket_notation.txt" get .people.name; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_33_1``.


.. _example_set_get_test_33_2:

Bracket notation indexes into array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With the same metadata, 'get .people[0].name' returns "bob"

**Get metadata:**

.. code-block:: console

   $ fae "bracket_notation.txt" get '.people[0].name'
   "bob"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_33_2``.

