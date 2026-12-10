.. _examples_set_get_group_29:

Pipe with Process Substitution
==============================

Tests bash process substitution features with fae commands.

DESIGN DECISIONS:

- Process substitution <(...) works with fae set
- Process substitution works with diff for comparing outputs
- Multiple process substitutions can combine inputs
- Compatible with bash's advanced redirection features

Process substitution enables powerful comparisons and combinations
that would be awkward with temporary files.


.. _example_set_get_test_29_1:

Process substitution input
~~~~~~~~~~~~~~~~~~~~~~~~~~

Use process substitution for input

**Set metadata:**

.. code-block:: console

   $ fae pipe_proc_sub.txt set < <(echo '{"process_sub": "input"}')

**Get metadata:**

.. code-block:: console

   $ fae pipe_proc_sub.txt get process_sub
   "input"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_29_1``.


.. _example_set_get_test_29_2:

Process substitution for diff
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Use process substitution to compare outputs

**Set metadata:**

.. code-block:: console

   $ fae proc_sub1.txt set '{"key": "value1"}'

**Set metadata:**

.. code-block:: console

   $ fae proc_sub2.txt set '{"key": "value2"}'

**Get metadata:**

.. code-block:: console

   $ diff <(fae proc_sub1.txt get key) <(fae proc_sub2.txt get key)
   1c1
   < "value1"
   ---
   > "value2"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_29_2``.


.. _example_set_get_test_29_3:

Combine inputs with process substitution
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Merge JSON from multiple sources

**Command:**

.. code-block:: console

   $ jq -s 'add' <(echo '{"a": 1}') <(echo '{"b": 2}') | fae proc_sub_combine.txt set

**Command:**

.. code-block:: console

   $ fae proc_sub_combine.txt get
   {
       "a": 1,
       "b": 2
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_29_3``.

