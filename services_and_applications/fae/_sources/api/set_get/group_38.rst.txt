.. _examples_set_get_group_38:

Recursive Set/Get Paths
=======================

Tests set, get and rm with -r on a directory tree.

DESIGN DECISIONS:

- 'fae <dir> -r set KEY=VALUE' writes the key to every file under the
  directory, however deeply nested.

- 'fae <dir> -r get' reads every mapped file under the directory. Several
  files print as a list of one-entry objects, [{"<path>": value}, ...];
  flags such as --paths go before the query.

- 'fae <dir> -r rm KEY' removes the key from every mapped file under the
  directory and leaves the files themselves alone.


.. _example_set_get_test_38_1:

Recursive set writes every filesystem file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Set metadata recursively on the directory tree

**Set metadata:**

.. code-block:: console

   $ fae "recursive" -r set 'recursive=true'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_38_1``.


.. _example_set_get_test_38_2:

Recursive get reads all mapped descendants
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Get recursively returns metadata for every nested file

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_38_2``.


.. _example_set_get_test_38_3:

Recursive rm removes the key from every mapped descendant
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

\`fae <dir> -r rm recursive\` takes the key off the whole tree; with nothing left, \`fae <dir> -r get\` finds nothing

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_38_3``.

