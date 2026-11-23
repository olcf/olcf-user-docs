.. _examples_find_group_20:

Directory Removal Persistence
=============================

Tests metadata persistence when entire directories are removed. This extends
the orphaned metadata concept to bulk directory operations.

DESIGN DECISIONS:

- Removing a directory (rm -rf) does not remove metadata for its contents
- All file metadata within the removed directory remains searchable
- Directory structure is preserved in the metadata paths
- This enables 'undo' scenarios where a directory is restored
- Metadata spans directory boundaries (stored per-file, not per-directory)
- \`fae <dir> -r rm\` removes the metadata of a deleted directory's files

This is particularly important for project workflows where directories may be
archived, moved to backup, or accidentally deleted. The metadata survives.


.. _example_find_test_20_1:

Initial directory find
~~~~~~~~~~~~~~~~~~~~~~

Recursive find in nested directory structure

**Find files:**

.. code-block:: console

   $ fae "dir_persist_test" -r find 'project=="alpha"'
   dir_persist_test/project_a/README.md
   dir_persist_test/project_a/src/main.py
   dir_persist_test/project_a/src/utils.py
   dir_persist_test/project_a/docs/guide.md

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_1``.


.. _example_find_test_20_2:

Find source files
~~~~~~~~~~~~~~~~~

Find all source files across project directories

**Find files:**

.. code-block:: console

   $ fae "dir_persist_test" -r find 'type=="source"'
   dir_persist_test/project_a/src/main.py
   dir_persist_test/project_a/src/utils.py
   dir_persist_test/project_b/src/app.js

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_2``.


.. _example_find_test_20_4:

After project removal
~~~~~~~~~~~~~~~~~~~~~

Metadata persists after entire project directory removed

**Find files:**

.. code-block:: console

   $ fae "dir_persist_test" -r find 'type=="source"'
   dir_persist_test/project_a/src/main.py
   dir_persist_test/project_a/src/utils.py
   dir_persist_test/project_b/src/app.js

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_4``.


.. _example_find_test_20_5:

Alpha project persists
~~~~~~~~~~~~~~~~~~~~~~

All alpha project metadata accessible after directory deletion

**Find files:**

.. code-block:: console

   $ fae "dir_persist_test" -r find 'project=="alpha"'
   dir_persist_test/project_a/README.md
   dir_persist_test/project_a/src/main.py
   dir_persist_test/project_a/src/utils.py
   dir_persist_test/project_a/docs/guide.md

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_5``.


.. _example_find_test_20_6:

Python language persists
~~~~~~~~~~~~~~~~~~~~~~~~

Language metadata persists after directory deletion

**Find files:**

.. code-block:: console

   $ fae "dir_persist_test" -r find 'language=="python"'
   dir_persist_test/project_a/src/main.py
   dir_persist_test/project_a/src/utils.py

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_6``.


.. _example_find_test_20_7:

rm -r removes the metadata of a deleted directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

project\_a is gone: its four files' metadata goes, project\_b keeps its own

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_20_7``.

