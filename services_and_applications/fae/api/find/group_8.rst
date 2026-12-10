.. _examples_find_group_8:

Directory Behavior
==================

Tests how the find command handles directory arguments with and without the
-r flag. This clarifies the explicit contract around directory handling.

BEHAVIOR:

- Without -r, a directory argument is tested as an entry itself (its own
  metadata, if any); its contents are not searched and it is not an error

- '.' without -r searches the immediate children of the current directory
- Mixing files and directories: the files are searched, the directories'
  contents are not

- With -r, the named path and everything below it are searched
- Subdirectory globs (dir/\*.txt) match immediate children without -r
- Explicit file paths always work, regardless of nesting depth


.. _example_find_test_8_1:

Directory without -r does not search its contents
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A directory path without -r is tested as an entry itself; the files inside it are not searched

**Find files:**

.. code-block:: console

   $ fae "subdir1" find 'category=="fruit"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_1``.


.. _example_find_test_8_2:

Recursive subdirectory
~~~~~~~~~~~~~~~~~~~~~~

Use -r on subdirectory to search it and all nested directories

**Find files:**

.. code-block:: console

   $ fae "subdir1" -r find 'price>5'
   subdir1/file4.txt
   subdir1/nested/file5.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_2``.


.. _example_find_test_8_3:

Subdirectory glob
~~~~~~~~~~~~~~~~~

Use glob to search immediate contents of subdirectory

**Find files:**

.. code-block:: console

   $ fae subdir1/*.txt find 'category=="fruit"'
   subdir1/file4.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_3``.


.. _example_find_test_8_4:

Explicit nested file
~~~~~~~~~~~~~~~~~~~~

Directly specify a deeply nested file path

**Find files:**

.. code-block:: console

   $ fae "subdir1/nested/file5.txt" find 'name=="eggplant"'
   subdir1/nested/file5.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_4``.


.. _example_find_test_8_5:

Multiple directories without -r do not search their contents
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Several directory arguments without -r are each tested as entries; the files inside them are not searched

**Find files:**

.. code-block:: console

   $ fae "subdir1" "subdir2" find 'category=="fruit"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_5``.


.. _example_find_test_8_6:

Mix file and directory
~~~~~~~~~~~~~~~~~~~~~~

When mixing files and directories without -r, the files are searched and the directory's contents are not

**Find files:**

.. code-block:: console

   $ fae "file1.txt" "subdir1" find 'category=="fruit"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_6``.

