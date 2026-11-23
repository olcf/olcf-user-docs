.. _examples_find_group_18:

Metadata Persistence
====================

Tests that metadata persists in the .fae directory even when files are deleted.
This enables recovery scenarios and demonstrates the separation of metadata
storage from file existence.

DESIGN DECISIONS:

- Metadata is stored in .fae directory, separate from the files themselves
- Deleting a file (rm) does NOT delete its metadata
- Metadata for deleted files remains searchable via recursive find
- 'fae rm' explicitly removes metadata (intentional cleanup)
- Recreating a file restores access to its orphaned metadata
- This design prevents accidental metadata loss from file operations

The persistence model means users don't lose carefully curated metadata when
files are temporarily removed, moved, or renamed outside of fae's awareness.


.. _example_find_test_18_1:

Initial persistence state
~~~~~~~~~~~~~~~~~~~~~~~~~

Verify metadata is findable with files present

**Find files:**

.. code-block:: console

   $ fae persist_test_dir/*.txt find 'project=="alpha"'
   persist_test_dir/doc1.txt
   persist_test_dir/doc3.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_1``.


.. _example_find_test_18_3:

Deleted files metadata persists
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Metadata remains findable after files are deleted (no fae rm called)

**Find files:**

.. code-block:: console

   $ fae "persist_test_dir" -r find 'project=="alpha"'
   persist_test_dir/doc1.txt
   persist_test_dir/doc3.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_3``.


.. _example_find_test_18_4:

All deleted findable
~~~~~~~~~~~~~~~~~~~~

All deleted files' metadata remains in .fae directory

**Find files:**

.. code-block:: console

   $ fae "persist_test_dir" -r find 'project=="alpha" or project=="beta"'
   persist_test_dir/doc1.txt
   persist_test_dir/doc2.txt
   persist_test_dir/doc3.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_4``.


.. _example_find_test_18_5:

Complex query deleted
~~~~~~~~~~~~~~~~~~~~~

Complex queries work on orphaned metadata

**Find files:**

.. code-block:: console

   $ fae "persist_test_dir" -r find 'project=="alpha" and priority>1'
   persist_test_dir/doc3.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_5``.


.. _example_find_test_18_6:

.fae directory persists
~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_dir\_exists .fae

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_6``.


.. _example_find_test_18_7:

Recreated files metadata
~~~~~~~~~~~~~~~~~~~~~~~~

Metadata still accessible after recreating files

**Find files:**

.. code-block:: console

   $ fae persist_test_dir/*.txt find 'project=="alpha"'
   persist_test_dir/doc1.txt
   persist_test_dir/doc3.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_7``.


.. _example_find_test_18_8:

Updated metadata
~~~~~~~~~~~~~~~~

Metadata can be updated after file recreation

**Find files:**

.. code-block:: console

   $ fae "persist_test_dir/doc1.txt" find 'status=="archived"'
   persist_test_dir/doc1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_8``.


.. _example_find_test_18_9:

Old value overwritten
~~~~~~~~~~~~~~~~~~~~~

Old metadata value no longer matches after update

**Find files:**

.. code-block:: console

   $ fae "persist_test_dir/doc1.txt" find 'status=="active"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_9``.


.. _example_find_test_18_10:

Deleted again findable
~~~~~~~~~~~~~~~~~~~~~~

Updated metadata still findable after second deletion

**Find files:**

.. code-block:: console

   $ fae "persist_test_dir" -r find 'status=="archived"'
   persist_test_dir/doc1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_10``.


.. _example_find_test_18_12:

After fae rm metadata gone
~~~~~~~~~~~~~~~~~~~~~~~~~~

fae rm permanently removes metadata from .fae directory

**Find files:**

.. code-block:: console

   $ fae "persist_test_dir" -r find 'status=="archived"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_12``.


.. _example_find_test_18_13:

Other metadata unaffected
~~~~~~~~~~~~~~~~~~~~~~~~~

fae rm only affects specified file's metadata

**Find files:**

.. code-block:: console

   $ fae "persist_test_dir" -r find 'project=="beta"'
   persist_test_dir/doc2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_13``.

