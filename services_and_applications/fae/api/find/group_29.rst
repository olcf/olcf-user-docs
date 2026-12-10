.. _examples_find_group_29:

Search Paths from Standard Input
================================

Tests 'fae - find': the paths to search are read from standard input, one
per line, so find can narrow down a list another command produced -- including
another find.

DESIGN DECISIONS:

- '-' in the path position reads the paths to search from stdin
- Only the listed paths are searched
- -r applies to each listed path, exactly as if it were typed
- Results are printed relative to the working directory, so they can be
  piped again

- A '.' read from stdin is a path like any other
- No paths on stdin: a warning on stderr, nothing printed, exit 0


.. _example_find_test_29_1:

Only the listed paths are searched
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

file2.txt also matches, but it was not piped in

**Find files:**

.. code-block:: console

   $ printf 'file1.txt\nfile3.json\n' | fae - find 'category=="fruit"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_29_1``.


.. _example_find_test_29_2:

-r recurses a piped directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A directory read from stdin is searched recursively with -r

**Find files:**

.. code-block:: console

   $ printf 'subdir1\n' | fae - -r find 'category=="vegetable"'
   subdir1/nested/file5.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_29_2``.


.. _example_find_test_29_3:

Results are relative to the working directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run from a subdirectory, the results are relative to it

**Find files:**

.. code-block:: console

   $ (cd subdir1 && printf '.\n' | fae - -r find 'price > 1')
   file4.txt
   nested/file5.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_29_3``.


.. _example_find_test_29_4:

find piped into find narrows the result
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The second find searches only what the first one matched

**Find files:**

.. code-block:: console

   $ fae . -r find 'category=="fruit"' | fae - find 'price > 10'
   subdir1/file4.txt
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_29_4``.


.. _example_find_test_29_5:

No paths on stdin is a warning
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Nothing is searched and nothing is printed on stdout

**Find files:**

.. code-block:: console

   $ printf '' | fae - find 'price > 1'
   WARNING no paths on standard input; nothing to do

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_29_5``.

