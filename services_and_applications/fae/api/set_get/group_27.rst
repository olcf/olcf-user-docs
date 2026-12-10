.. _examples_set_get_group_27:

Pipe with Special Content
=========================

Tests piping JSON containing challenging content types.

DESIGN DECISIONS:

- Unicode in piped JSON is preserved
- Escaped characters survive the pipe
- Newline escapes in JSON strings work correctly
- Large JSON can be piped
- Shell metacharacters don't interfere with piped content

Special content tests ensure the pipe mechanism is robust against
edge cases that could corrupt data or cause parsing failures.


.. _example_set_get_test_27_1:

Pipe unicode content
~~~~~~~~~~~~~~~~~~~~

Pipe JSON containing Unicode characters

**Command:**

.. code-block:: console

   $ echo '{"greeting": "こんにちは"...}' | fae "pipe_special.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_1``.


.. _example_set_get_test_27_2:

Pipe escaped content
~~~~~~~~~~~~~~~~~~~~

Pipe JSON with escaped characters

**Command:**

.. code-block:: console

   $ echo '{"path": "/usr/local/bin"...}' | fae "pipe_escaped.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_2``.


.. _example_set_get_test_27_3:

Pipe content with newlines
~~~~~~~~~~~~~~~~~~~~~~~~~~

Pipe JSON string containing newline escapes

**Command:**

.. code-block:: console

   $ echo '{"multiline": "line1\nline2\nline3"}' | fae "pipe_newlines.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_3``.


.. _example_set_get_test_27_4:

Pipe large JSON array
~~~~~~~~~~~~~~~~~~~~~

Pipe JSON with 100-element array

**Command:**

.. code-block:: console

   $ echo '{"large": [1..100]}' | fae "pipe_large.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_4``.


.. _example_set_get_test_27_5:

Pipe with shell special chars
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Pipe JSON containing shell metacharacters

**Command:**

.. code-block:: console

   $ echo '{"special": "test $VAR..."}' | fae "pipe_shell_chars.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_5``.

