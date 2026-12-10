.. _examples_mv_group_20:

Cross-Repo with Nested Repos
============================

Tests scenarios where fae repositories are nested inside each other.

DESIGN DECISIONS:

- Nested repos are supported (a .fae inside another .fae-tracked directory)
- Each .fae folder is independent - closest ancestor wins for any file
- Moving between nested and parent repos should work correctly
- The daemon must correctly identify which repo a file belongs to
- Nested repos are a valid use case (e.g., submodules with separate metadata)

Nested repositories add complexity but are sometimes necessary. The daemon
uses the 'closest .fae ancestor' rule to determine ownership.


.. _example_mv_test_20_1:

Move from nested repo
~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_b/from_nested.txt get
   {
       "in_nested": true
   }


.. _example_mv_test_20_1b:

Nested repo - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/nested_repo/nested_file.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_20_2:

Daemon handles nested repos
~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global

