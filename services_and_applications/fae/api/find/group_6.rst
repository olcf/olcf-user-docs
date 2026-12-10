.. _examples_find_group_6:

Recursive Search (-r flag)
==========================

Tests the -r flag for recursively searching directory trees. This is essential
for searching large project structures without manually specifying every file.

DESIGN DECISIONS:

- Without -r: a directory argument is tested as an entry itself; its contents
  are not searched ('.' searches its immediate children)

- With -r: the named path and everything below it are searched
- The -r flag mirrors familiar Unix tools (grep -r, find)
- A recursive search from a parent also spans the subrepositories it has
  recorded (--private adds your own unrecorded ones)

- Output paths are relative to the directory fae was run from
- Recursive search can start from any directory, not just the repo root

The explicit opt-in for recursion (-r) prevents accidental searches of massive
directory trees and makes the default behavior predictable and fast.


.. _example_find_test_6_1:

Recursive search
~~~~~~~~~~~~~~~~

Use -r flag to recursively search all files in directory tree

**Find files:**

.. code-block:: console

   $ fae "find_test_dir" -r find 'category=="fruit"'
   file1.txt
   file2.txt
   subdir1/file4.txt
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_1``.


.. _example_find_test_6_2:

Recursive with comparison
~~~~~~~~~~~~~~~~~~~~~~~~~

Recursive search with numeric comparison finds nested files

**Find files:**

.. code-block:: console

   $ fae "find_test_dir" -r find 'price>10'
   subdir1/file4.txt
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_2``.


.. _example_find_test_6_3:

Recursive search vegetables
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Find all vegetables recursively including deeply nested files

**Find files:**

.. code-block:: console

   $ fae "find_test_dir" -r find 'category=="vegetable"'
   file3.json
   subdir1/nested/file5.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_3``.


.. _example_find_test_6_4:

Recursive with nested key
~~~~~~~~~~~~~~~~~~~~~~~~~

Recursive search using nested object property

**Find files:**

.. code-block:: console

   $ fae "find_test_dir" -r find 'details.color=="purple"'
   subdir1/nested/file5.txt
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_4``.

