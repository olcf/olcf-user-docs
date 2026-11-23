.. _examples_mv_group_15:

Large Directory Trees
=====================

Tests moving directories containing many files to ensure the daemon scales.

DESIGN DECISIONS:

- The daemon must handle directories with many files efficiently
- All files with metadata in the tree must be transferred
- Performance should degrade gracefully, not catastrophically
- No hardcoded limits on files per directory
- Batch processing may be used internally for efficiency

Large directory moves are common when reorganizing projects. The daemon
must handle these without excessive delay or resource consumption.


.. _example_mv_test_15_1a:

Large dir - first file
~~~~~~~~~~~~~~~~~~~~~~

15.1a Large dir - first file

**Get metadata:**

.. code-block:: console

   $ fae repo_b/large_dir/file_1.txt get index
   1


.. _example_mv_test_15_1b:

Large dir - middle file
~~~~~~~~~~~~~~~~~~~~~~~

15.1b Large dir - middle file

**Get metadata:**

.. code-block:: console

   $ fae repo_b/large_dir/file_5.txt get index
   5


.. _example_mv_test_15_1c:

Large dir - last file
~~~~~~~~~~~~~~~~~~~~~

15.1c Large dir - last file

**Get metadata:**

.. code-block:: console

   $ fae repo_b/large_dir/file_10.txt get index
   10


.. _example_mv_test_15_1d:

Large dir - source file 1 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

15.1d Large dir - source file 1 cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/large_dir/file_1.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_15_1e:

Large dir - source file 5 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

15.1e Large dir - source file 5 cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/large_dir/file_5.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_15_1f:

Large dir - source file 10 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

15.1f Large dir - source file 10 cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/large_dir/file_10.txt get; echo "exit=$?"
   exit=3

