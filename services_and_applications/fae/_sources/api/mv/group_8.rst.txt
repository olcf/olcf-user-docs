.. _examples_mv_group_8:

Empty Directories and Partial Metadata
======================================

Tests edge cases with empty directories and directories where only some
files have metadata.

DESIGN DECISIONS:

- Empty directories can be moved without any metadata operations
- Directories with mixed files (some with metadata, some without) must handle
  only the files that have metadata

- Files without metadata in a moved directory should remain metadata-free
- The daemon must not fail or hang when encountering empty directories

These scenarios are common in real usage: users often have project folders
with a mix of tracked and untracked files.


.. _example_mv_test_8_1:

Empty directory move successful
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

8.1 Empty directory move successful


.. _example_mv_test_8_2a:

Partial metadata - file with meta
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

8.2a Partial metadata - file with meta

**Command:**

.. code-block:: console

   $ fae repo_b/partial_meta/with_meta.txt get
   {
       "has_meta": true
   }


.. _example_mv_test_8_2b:

Partial metadata - file without meta
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

8.2b Partial metadata - file without meta

**Command:**

.. code-block:: console

   $ fae repo_b/partial_meta/no_meta.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_8_2c:

Partial metadata - source with\_meta cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

8.2c Partial metadata - source with\_meta cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/partial_meta/with_meta.txt get; echo "exit=$?"
   exit=3

