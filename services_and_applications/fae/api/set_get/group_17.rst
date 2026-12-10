.. _examples_set_get_group_17:

JSON Input Formats
==================

Tests the relaxed JSON input formats that set accepts.

DESIGN DECISIONS:

- Strict JSON is always accepted
- Unquoted keys are accepted ({ name: "test" })
- Single-quoted strings are accepted ({ flavor: 'vanilla' })
- Trailing commas are accepted ({ "item1": 1, })
- Parser is lenient on input, strict on output

The parser aims to be forgiving of common mistakes and variations.
Output is always valid JSON, but input can be more flexible.


.. _example_set_get_test_17_1:

Unquoted keys
~~~~~~~~~~~~~

Set JSON with unquoted keys (relaxed format)

**Set metadata:**

.. code-block:: console

   $ fae "json_formats.txt" set '{ name: "test", value: 42 }'

**Get metadata:**

.. code-block:: console

   $ fae "json_formats.txt" get "name"
   "test"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1``.


.. _example_set_get_test_17_2:

Single quoted strings
~~~~~~~~~~~~~~~~~~~~~

Set JSON with single-quoted string values

**Set metadata:**

.. code-block:: console

   $ fae "json_formats.txt" set "{ flavor: 'vanilla' }"

**Get metadata:**

.. code-block:: console

   $ fae "json_formats.txt" get "flavor"
   "vanilla"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_2``.


.. _example_set_get_test_17_3:

Trailing commas
~~~~~~~~~~~~~~~

Set JSON with a trailing comma

**Set metadata:**

.. code-block:: console

   $ fae "json_formats.txt" set '{ "item1": 1, "item2": 2, }'

**Get metadata:**

.. code-block:: console

   $ fae "json_formats.txt" get "item1"
   1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_3``.

