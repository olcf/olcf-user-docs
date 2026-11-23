.. _examples_set_get_group_19:

Edge Cases
==========

Tests boundary conditions and extreme scenarios.

DESIGN DECISIONS:

- Very long strings (1000+ chars) are supported
- Many keys (50+) per file are supported
- Deep nesting (10+ levels) is supported
- Large arrays (100+ elements) are supported
- No arbitrary limits imposed by the metadata system

These tests ensure the system handles real-world extremes gracefully.
Limits, if any, should come from the underlying storage, not the API.


.. _example_set_get_test_19_1:

Very long string
~~~~~~~~~~~~~~~~

Set and retrieve a 1000-character string

**Set metadata:**

.. code-block:: console

   $ fae edge_cases.txt set "long=\"$(printf 'x%.0s' {1..1000})\""

**Get metadata:**

.. code-block:: console

   $ fae edge_cases.txt get long | jq -r 'length'
   1000

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_1``.


.. _example_set_get_test_19_2:

Many keys (50)
~~~~~~~~~~~~~~

Set 50 different keys and retrieve one

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_2``.


.. _example_set_get_test_19_3:

Deep nesting (10 levels)
~~~~~~~~~~~~~~~~~~~~~~~~

Create and access 10-level deep nesting

**Set metadata:**

.. code-block:: console

   $ fae "deep_nesting.txt" set 'l1.l2.l3.l4.l5.l6.l7.l8.l9.l10="bottom"'

**Get metadata:**

.. code-block:: console

   $ fae "deep_nesting.txt" get "l1.l2.l3.l4.l5.l6.l7.l8.l9.l10"
   "bottom"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_3``.


.. _example_set_get_test_19_4:

Large array (100 elements)
~~~~~~~~~~~~~~~~~~~~~~~~~~

Set and access element in 100-element array

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_4``.

