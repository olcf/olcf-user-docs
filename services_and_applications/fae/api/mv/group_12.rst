.. _examples_mv_group_12:

Error Recovery
==============

Tests daemon resilience when unusual or error-prone operations occur.

DESIGN DECISIONS:

- The daemon must not crash on unexpected filesystem states
- Moving then immediately deleting a file should not cause issues
- Moving files to/from non-fae directories should be handled gracefully
- Metadata for files moved outside fae repos becomes orphaned (intentional)
- Files moved into fae repos from outside should not gain phantom metadata

Error recovery is critical for a background daemon. Users should never need
to restart the daemon due to unusual file operations.


.. _example_mv_test_12_1:

Daemon survives move-then-delete
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global


.. _example_mv_test_12_2:

Daemon handles move to non-repo
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global


.. _example_mv_test_12_2b:

Move to non-repo - source metadata becomes orphaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/to_non_repo.txt get
   {
       "leaving_repo": true
   }


.. _example_mv_test_12_3:

Daemon handles move from non-repo
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global


.. _example_mv_test_12_4:

No metadata for file from outside
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/from_outside.txt get; echo "exit=$?"
   exit=3

