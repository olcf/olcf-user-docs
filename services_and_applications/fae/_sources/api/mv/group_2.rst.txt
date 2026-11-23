.. _examples_mv_group_2:

File Move Without Metadata
==========================

Tests that files without fae metadata can be moved freely between repositories
without the daemon creating phantom metadata or interfering with the operation.

DESIGN DECISIONS:

- Not all files in a fae repo have metadata - only those explicitly tagged
- Moving a file without metadata should be a no-op for the daemon
- The daemon must not create empty metadata entries for untagged files
- File operations should complete normally regardless of metadata presence
- This ensures fae is non-intrusive for files users haven't explicitly tagged

The daemon's job is to preserve existing metadata, not to create metadata
where none existed. This keeps the system lightweight and predictable.


.. _example_mv_test_2_1:

File without metadata moves successfully
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

2.1 File without metadata moves successfully


.. _example_mv_test_2_2:

No phantom metadata created
~~~~~~~~~~~~~~~~~~~~~~~~~~~

2.2 No phantom metadata created

**Command:**

.. code-block:: console

   $ fae repo_b/no_meta.txt get; echo "exit=$?"
   exit=3

