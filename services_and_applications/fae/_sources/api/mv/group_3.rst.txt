.. _examples_mv_group_3:

Directory Move Between Repos
============================

Tests moving entire directories containing files with metadata. The daemon must
recursively transfer metadata for all files within the moved directory structure.

DESIGN DECISIONS:

- Directory moves are atomic from the filesystem's perspective (single rename)
- The daemon receives one move event for the directory, not individual files
- Daemon must recursively scan the moved directory to find all files with metadata
- All metadata entries must be transferred, preserving relative paths
- Source repository must be completely cleaned of all moved metadata
- Nested directory structures (multiple levels deep) must be handled correctly

This is more complex than single-file moves because the daemon must enumerate
directory contents and transfer multiple metadata entries atomically.


.. _example_mv_test_3_1a:

Directory move - file metadata preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.1a Directory move - file metadata preserved

**Command:**

.. code-block:: console

   $ fae repo_b/move_dir/inside.txt get
   {
       "location": "inside_dir"
   }


.. _example_mv_test_3_1b:

Directory move - value correct
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.1b Directory move - value correct

**Get metadata:**

.. code-block:: console

   $ fae repo_b/move_dir/inside.txt get location
   "inside_dir"


.. _example_mv_test_3_1c:

Source metadata cleaned - move\_dir/inside.txt
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.1c Source metadata cleaned - move\_dir/inside.txt

**Command:**

.. code-block:: console

   $ fae repo_a/move_dir/inside.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_3_2a:

Multiple files - file\_a metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.2a Multiple files - file\_a metadata

**Get metadata:**

.. code-block:: console

   $ fae repo_b/multi_dir/file_a.txt get id
   "a"


.. _example_mv_test_3_2b:

Multiple files - file\_b metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.2b Multiple files - file\_b metadata

**Get metadata:**

.. code-block:: console

   $ fae repo_b/multi_dir/file_b.txt get id
   "b"


.. _example_mv_test_3_2c:

Multiple files - file\_c metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.2c Multiple files - file\_c metadata

**Get metadata:**

.. code-block:: console

   $ fae repo_b/multi_dir/file_c.txt get id
   "c"


.. _example_mv_test_3_2d:

Source cleaned - multi\_dir/file\_a
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.2d Source cleaned - multi\_dir/file\_a

**Command:**

.. code-block:: console

   $ fae repo_a/multi_dir/file_a.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_3_2e:

Source cleaned - multi\_dir/file\_b
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.2e Source cleaned - multi\_dir/file\_b

**Command:**

.. code-block:: console

   $ fae repo_a/multi_dir/file_b.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_3_2f:

Source cleaned - multi\_dir/file\_c
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.2f Source cleaned - multi\_dir/file\_c

**Command:**

.. code-block:: console

   $ fae repo_a/multi_dir/file_c.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_3_3a:

Nested dir - top level
~~~~~~~~~~~~~~~~~~~~~~

3.3a Nested dir - top level

**Get metadata:**

.. code-block:: console

   $ fae repo_b/nested/top.txt get depth
   0


.. _example_mv_test_3_3b:

Nested dir - mid level
~~~~~~~~~~~~~~~~~~~~~~

3.3b Nested dir - mid level

**Get metadata:**

.. code-block:: console

   $ fae repo_b/nested/level1/mid.txt get depth
   1


.. _example_mv_test_3_3c:

Nested dir - deep level
~~~~~~~~~~~~~~~~~~~~~~~

3.3c Nested dir - deep level

**Get metadata:**

.. code-block:: console

   $ fae repo_b/nested/level1/level2/deep.txt get depth
   2


.. _example_mv_test_3_3d:

Source cleaned - nested/top.txt
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.3d Source cleaned - nested/top.txt

**Command:**

.. code-block:: console

   $ fae repo_a/nested/top.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_3_3e:

Source cleaned - nested/level1/mid.txt
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.3e Source cleaned - nested/level1/mid.txt

**Command:**

.. code-block:: console

   $ fae repo_a/nested/level1/mid.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_3_3f:

Source cleaned - nested/level1/level2/deep.txt
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.3f Source cleaned - nested/level1/level2/deep.txt

**Command:**

.. code-block:: console

   $ fae repo_a/nested/level1/level2/deep.txt get; echo "exit=$?"
   exit=3

