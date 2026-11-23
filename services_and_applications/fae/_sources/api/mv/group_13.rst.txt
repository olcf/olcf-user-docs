.. _examples_mv_group_13:

Metadata Cleanup Verification
=============================

Explicitly verifies that source repositories are properly cleaned after moves.

DESIGN DECISIONS:

- Once the daemon has followed the move, the source repo holds no trace of the
  metadata (the destination is written first, then the source entry is removed)

- The .fae folder in the source should not retain orphaned entries

Stale metadata in source repos would cause confusion and waste storage.
This test group specifically validates the cleanup behavior.


.. _example_mv_test_13_1:

Source repo metadata cleaned up
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

13.1 Source repo metadata cleaned up

**Command:**

.. code-block:: console

   $ fae repo_a/cleanup_test.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_13_2:

Destination repo has metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

13.2 Destination repo has metadata

**Command:**

.. code-block:: console

   $ fae repo_b/cleanup_test.txt get
   {
       "cleanup": "test"
   }

