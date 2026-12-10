.. _examples_set_get_group_14:

Whitespace and Formatting
=========================

Tests handling of whitespace characters in string values.

DESIGN DECISIONS:

- Leading and trailing spaces in strings are preserved
- Tab characters (\\t) can be stored in strings
- Newline characters (\\n) can be stored in strings
- Whitespace is never trimmed inside a quoted string (an unquoted value is
  trimmed: 'name=  hi  ' stores "hi")

- JSON escape sequences are interpreted correctly

Whitespace preservation is critical for certain use cases (code snippets,
formatted text). Users have full control over string content.


.. _example_set_get_test_14_1:

String with leading/trailing spaces
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Preserve spaces in string values

**Set metadata:**

.. code-block:: console

   $ fae "whitespace.txt" set 'padded="  spaces  "'

**Get metadata:**

.. code-block:: console

   $ fae "whitespace.txt" get "padded"
   "  spaces  "

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_14_1``.


.. _example_set_get_test_14_2:

String with tabs
~~~~~~~~~~~~~~~~

Set string containing tab character

**Set metadata:**

.. code-block:: console

   $ fae "whitespace.txt" set 'tabbed="hello\tworld"'

**Get metadata:**

.. code-block:: console

   $ fae "whitespace.txt" get "tabbed"
   "hello\tworld"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_14_2``.


.. _example_set_get_test_14_3:

String with newlines
~~~~~~~~~~~~~~~~~~~~

Set string containing newline character

**Set metadata:**

.. code-block:: console

   $ fae "whitespace.txt" set 'multiline="line1\nline2"'

**Get metadata:**

.. code-block:: console

   $ fae "whitespace.txt" get "multiline"
   "line1\nline2"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_14_3``.

