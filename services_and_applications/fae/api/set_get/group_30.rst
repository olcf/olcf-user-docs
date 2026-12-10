.. _examples_set_get_group_30:

Pipe with Here Documents
========================

Tests heredoc and herestring input methods.

DESIGN DECISIONS:

- Heredocs (<<) work for multiline JSON input
- Quoted heredocs (<<'EOF') prevent expansion
- Unquoted heredocs allow variable expansion
- Herestrings (<<<) work for single-line input
- Complex nested JSON works in heredocs

Heredocs are ergonomic for inline JSON definitions in scripts,
avoiding quote escaping complexity.


.. _example_set_get_test_30_1:

Here document input
~~~~~~~~~~~~~~~~~~~

Use here document for JSON input

**Set metadata:**

.. code-block:: console

   $ fae "heredoc.txt" set << 'EOF'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_1``.


.. _example_set_get_test_30_2:

Here document with expansion
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Use here document with variable expansion

**Set metadata:**

.. code-block:: console

   $ fae "heredoc_expand.txt" set << EOF (with $myvalue)

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_2``.


.. _example_set_get_test_30_3:

Here string input
~~~~~~~~~~~~~~~~~

Use here string for simple JSON input

**Set metadata:**

.. code-block:: console

   $ fae "herestring.txt" set <<< '{"herestring": "test"}'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_3``.


.. _example_set_get_test_30_4:

Complex here document
~~~~~~~~~~~~~~~~~~~~~

Use here document for complex nested JSON

**Set metadata:**

.. code-block:: console

   $ fae "heredoc_complex.txt" set << 'EOF' (complex nested)

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_4``.

