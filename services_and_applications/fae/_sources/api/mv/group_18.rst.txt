.. _examples_mv_group_18:

Subdirectory Operations
=======================

Tests that fae commands work correctly when executed from subdirectories
within a repository.

DESIGN DECISIONS:

- fae commands can be run from any directory within a repo
- The daemon correctly identifies the repo root regardless of cwd
- Relative paths in fae commands resolve correctly from subdirectories
- Metadata paths are stored relative to repo root, not cwd
- Moving files set from subdirectories works identically to root-level files

Users often work in subdirectories. The fae CLI and daemon must handle
this transparently.


.. _example_mv_test_18_1:

Set/get from subdirectory
~~~~~~~~~~~~~~~~~~~~~~~~~

18.1 Set/get from subdirectory


.. _example_mv_test_18_2:

Subdirectory file metadata moves
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

18.2 Subdirectory file metadata moves

**Command:**

.. code-block:: console

   $ fae repo_b/file_from_subdir.txt get
   {
       "from_subdir": true
   }


.. _example_mv_test_18_2b:

Subdirectory file - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

18.2b Subdirectory file - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/subtest/file.txt get; echo "exit=$?"
   exit=3

