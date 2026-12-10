.. _examples_find_group_32:

Where find looks without -r
===========================

Tests which files find considers when -r is not given, and where -r goes.

DESIGN DECISIONS:

- From ., find looks at the files directly in the current directory
- Given any other directory, find without -r looks at that directory itself
  only, not at the files inside it: fae books find 'k' finds nothing even
  when books/a.txt matches

- -r searches everything under the path
- -r is an option of the path, so it comes before the command:
  fae books -r find 'k'. After find it is a usage error (exit 2)

The layout used: top.txt and books/a.txt, both with k=1.


.. _example_find_test_32_1:

From ., find looks at the files directly in it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

top.txt is in the current directory and is found; books/a.txt is one level down and is not

**Set metadata:**

.. code-block:: console

   $ fae top.txt set 'k=1'

**Set metadata:**

.. code-block:: console

   $ fae books/a.txt set 'k=1'

**Find files:**

.. code-block:: console

   $ fae . find 'k'
   top.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_1``.


.. _example_find_test_32_2:

Given a directory, find without -r looks at the directory itself
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

books has no metadata of its own, so fae books find 'k' finds nothing, although books/a.txt matches

**Find files:**

.. code-block:: console

   $ fae books find 'k'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_2``.


.. _example_find_test_32_3:

With -r, find searches everything under the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae books -r find 'k' finds books/a.txt

**Find files:**

.. code-block:: console

   $ fae books -r find 'k'
   books/a.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_3``.


.. _example_find_test_32_4:

-r after find is a usage error
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

-r must come before the command; after find it is an unrecognized argument, exit 2

**Find files:**

.. code-block:: console

   $ fae books find -r 'k' 2>&1; echo "exit=$?"
   usage: fae [-h] [--recursive] path <action> ...
   fae: error: unrecognized arguments: -r
   exit=2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_4``.

