.. _examples_find_group_19:

Orphaned Metadata Queries
=========================

Tests querying metadata for files that no longer exist on disk. 'Orphaned'
metadata is metadata without a corresponding file.

DESIGN DECISIONS:

- Orphaned metadata is intentionally preserved, not garbage collected
- Queries on orphaned metadata work identically to queries on existing files
- Recursive search (-r) finds both existing files and orphaned metadata
- Mixed results (some existing, some orphaned) are valid and useful
- The output filepath is the original path, even if file is deleted
- \`fae <dir> -r rm\` removes orphaned metadata: it acts on what is tracked,
  not on what is on disk

Use cases: finding metadata for accidentally deleted files, auditing what
metadata exists for files that were removed, recovery scenarios where files
will be restored.


.. _example_find_test_19_1:

Initial orphan find
~~~~~~~~~~~~~~~~~~~

Verify initial metadata is findable

**Find files:**

.. code-block:: console

   $ fae orphan_test_dir/*.txt find 'type=="temporary"'
   orphan_test_dir/temp1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_1``.


.. _example_find_test_19_2:

Deleted file findable
~~~~~~~~~~~~~~~~~~~~~

Single deleted file's metadata remains findable

**Find files:**

.. code-block:: console

   $ fae "orphan_test_dir" -r find 'type=="temporary"'
   orphan_test_dir/temp1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_2``.


.. _example_find_test_19_3:

Existing file still works
~~~~~~~~~~~~~~~~~~~~~~~~~

Query on existing file unaffected by orphaned metadata

**Find files:**

.. code-block:: console

   $ fae "orphan_test_dir/temp2.txt" find 'type=="permanent"'
   orphan_test_dir/temp2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_3``.


.. _example_find_test_19_4:

Both existing and orphaned
~~~~~~~~~~~~~~~~~~~~~~~~~~

Recursive search finds both existing files and orphaned metadata

**Find files:**

.. code-block:: console

   $ fae "orphan_test_dir" -r find 'expire_days>=0'
   orphan_test_dir/temp1.txt
   orphan_test_dir/temp2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_4``.


.. _example_find_test_19_6:

All files deleted
~~~~~~~~~~~~~~~~~

All metadata remains after all files deleted

**Find files:**

.. code-block:: console

   $ fae "orphan_test_dir" -r find 'type=="temporary" or type=="permanent"'
   orphan_test_dir/temp1.txt
   orphan_test_dir/temp2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_6``.


.. _example_find_test_19_7:

Numeric query orphaned
~~~~~~~~~~~~~~~~~~~~~~

Numeric queries work on orphaned metadata

**Find files:**

.. code-block:: console

   $ fae "orphan_test_dir" -r find 'expire_days>0'
   orphan_test_dir/temp1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_7``.


.. _example_find_test_19_8:

rm -r removes orphaned metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Both files are gone; rm -r -y on their directory removes what was kept for them

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_8``.

