.. _examples_mv_group_14:

Copy vs Move
============

Verifies that the daemon correctly distinguishes between copy and move
operations, only transferring metadata on moves.

DESIGN DECISIONS:

- MOVE (mv): metadata transfers from source to destination
- COPY (cp): metadata stays with the original, copy has no metadata
- This matches user expectations: a copy is a new, independent file
- The daemon watches for rename/move events, not read events
- Users who want metadata on copies must explicitly set it

The distinction is important: copies are meant to be independent files.
Automatically copying metadata would create unexpected coupling.


.. _example_mv_test_14_1a:

Original file keeps metadata after copy
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

14.1a Original file keeps metadata after copy

**Command:**

.. code-block:: console

   $ fae repo_a/copy_test.txt get
   {
       "copied": false
   }


.. _example_mv_test_14_1b:

Copied file has no metadata (copy != move)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

14.1b Copied file has no metadata (copy != move)

**Command:**

.. code-block:: console

   $ fae repo_b/copy_test.txt get; echo "exit=$?"
   exit=3

