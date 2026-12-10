.. _examples_set_get_group_24:

Piping Input to Set
===================

Tests piping JSON data via stdin to the set command.

DESIGN DECISIONS:

- 'fae file set' with no argument reads from stdin
- Piped input is parsed as JSON
- Works with echo, cat, and other commands
- Shell variable expansion works in piped input
- Multiline JSON is supported
- Both JSON objects and key=value format accepted

Pipe support enables powerful workflows: generate JSON elsewhere, then
pipe it to fae. This integrates fae with the Unix philosophy of composable
tools.


.. _example_set_get_test_24_1:

Pipe simple JSON to set
~~~~~~~~~~~~~~~~~~~~~~~

Pipe JSON object via stdin to set command

**Command:**

.. code-block:: console

   $ echo '{"piped": "value"}' | fae "pipe_input.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_1``.


.. _example_set_get_test_24_2:

Pipe complex JSON to set
~~~~~~~~~~~~~~~~~~~~~~~~

Pipe nested JSON object via stdin

**Command:**

.. code-block:: console

   $ echo '{"user": {"name": "Alice"...}}' | fae "pipe_complex.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_2``.


.. _example_set_get_test_24_3:

Pipe from cat command
~~~~~~~~~~~~~~~~~~~~~

Pipe JSON from file via cat

**Command:**

.. code-block:: console

   $ cat temp.json | fae "pipe_from_cat.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_3``.


.. _example_set_get_test_24_4:

Pipe with shell variables
~~~~~~~~~~~~~~~~~~~~~~~~~

Pipe JSON containing shell variable expansion

**Command:**

.. code-block:: console

   $ echo "{\"dynamic\": \"$myvar\"}" | fae "pipe_variables.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_4``.


.. _example_set_get_test_24_5:

Pipe multiline JSON
~~~~~~~~~~~~~~~~~~~

Pipe formatted multiline JSON

**Command:**

.. code-block:: console

   $ cat << 'EOF' | fae "pipe_multiline.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_5``.


.. _example_set_get_test_24_6:

Pipe array data
~~~~~~~~~~~~~~~

Pipe JSON with array and access element

**Command:**

.. code-block:: console

   $ echo '{"items": [1, 2, 3, 4, 5]}' | fae "pipe_array.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_6``.


.. _example_set_get_test_24_7:

Pipe from jq transformation
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Transform JSON with jq before piping to set

**Command:**

.. code-block:: console

   $ echo '{...}' | jq '{transformed: .original}' | fae "pipe_from_jq.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_7``.


.. _example_set_get_test_24_8:

Pipe key=value format
~~~~~~~~~~~~~~~~~~~~~

Pipe simple key=value assignment

**Command:**

.. code-block:: console

   $ echo 'piped_key="piped_value"' | fae "pipe_keyvalue.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_8``.


.. _example_set_get_test_24_9:

Pipe with command substitution
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Pipe JSON containing command output

**Command:**

.. code-block:: console

   $ echo "{\"hostname\": \"$(hostname)\"}" | fae "pipe_cmd_sub.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_9``.


.. _example_set_get_test_24_10:

Pipe empty object
~~~~~~~~~~~~~~~~~

Pipe empty JSON object

**Command:**

.. code-block:: console

   $ echo '{}' | fae "pipe_empty.txt" set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_10``.

