.. _examples_find_group_11:

Multiple File Arguments
=======================

Tests explicit multi-file targeting without globs or recursion. This allows
precise control over which files are searched.

DESIGN DECISIONS:

- Multiple file paths can be specified as separate arguments
- Each file is evaluated independently against the query
- Only matching files appear in output (filtering, not validation)
- Files from different directories can be mixed in one command
- Results come in tracking order, the same every time for a given repository
  and query; with several paths, each path's matches come in turn

- This is the most explicit and predictable way to search specific files

Multi-file arguments are useful when you know exactly which files to search,
perhaps from a previous command's output or a curated list.


.. _example_find_test_11_1:

Multiple explicit files
~~~~~~~~~~~~~~~~~~~~~~~

Specify multiple file paths directly

**Find files:**

.. code-block:: console

   $ fae "file1.txt" "file2.txt" find 'category=="fruit"'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_1``.


.. _example_find_test_11_2:

Multiple files partial match
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Only matching files are returned when querying multiple

**Find files:**

.. code-block:: console

   $ fae "file1.txt" "file3.json" find 'category=="fruit"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_2``.


.. _example_find_test_11_3:

Files from different subdirs
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Specify files from different subdirectories

**Find files:**

.. code-block:: console

   $ fae "subdir1/file4.txt" "subdir2/file6.txt" find 'category=="fruit"'
   subdir1/file4.txt
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_3``.

