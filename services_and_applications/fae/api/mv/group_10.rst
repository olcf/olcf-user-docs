.. _examples_mv_group_10:

Concurrent Operations
=====================

Tests race conditions where file operations and metadata operations happen
simultaneously.

DESIGN DECISIONS:

- The daemon must be resilient to race conditions
- If metadata is being written while a file is moved, no data should be lost
- The daemon should not crash or hang on race conditions
- Eventual consistency is acceptable - final state must be correct
- File locking should be minimal to avoid performance degradation

Race conditions are the hardest bugs to reproduce and fix. These tests
attempt to trigger timing-sensitive code paths.


.. _example_mv_test_10_1:

Race condition - file has metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_b/race.txt get
   {
       "initial": true,
       "during_move": true
   }


.. _example_mv_test_10_1b:

Race condition - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/race.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_10_2:

Daemon survives race condition
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global

