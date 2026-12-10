.. _examples_mv_group_17:

Overwrite Scenarios
===================

Tests what happens when a file is moved to a location where a file already exists.

DESIGN DECISIONS:

- When mv -f overwrites a destination, the source's metadata should 'win'
- The destination file's original metadata is replaced, not merged
- This matches filesystem semantics: the destination file is replaced entirely
- The daemon must handle the case where both files have metadata
- No metadata merge logic - source completely replaces destination

Overwrite behavior must be predictable. Since the file content is replaced,
the metadata should also be replaced to maintain consistency.


.. _example_mv_test_17_1:

Overwrite - source metadata wins
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/overwrite_src.txt get version
   "source"


.. _example_mv_test_17_1b:

Overwrite - source repo A cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/overwrite_src.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_17_2:

Daemon handles overwrite
~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global

