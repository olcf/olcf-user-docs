.. _examples_mv_group_22:

Directory Move With Content Files
=================================

Tests moving directories where contained files have both content and metadata.

DESIGN DECISIONS:

- Directory moves are atomic at the filesystem level
- All files within the directory must have content AND metadata preserved
- The daemon processes all files in the moved directory recursively
- Mixed content (some files with content, some empty) must work correctly
- Chain moves (A->B->C) of files with content must preserve content and metadata

This combines the complexity of directory moves with content integrity
verification, testing the full end-to-end scenario.


.. _example_mv_test_22_1a:

Dir with content - file\_a metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/content_dir/file_a.txt get id
   "a"


.. _example_mv_test_22_1b:

Dir with content - file\_b metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/content_dir/file_b.txt get id
   "b"


.. _example_mv_test_22_1c:

Dir with content - file\_c metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/content_dir/file_c.txt get id
   "c"


.. _example_mv_test_22_1e:

Dir with content - source file\_a cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/content_dir/file_a.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_1f:

Dir with content - source file\_b cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/content_dir/file_b.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_1g:

Dir with content - source file\_c cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/content_dir/file_c.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_2a:

Nested content - top level
~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/nested_content/top.txt get depth
   0


.. _example_mv_test_22_2b:

Nested content - mid level
~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/nested_content/level1/mid.txt get depth
   1


.. _example_mv_test_22_2c:

Nested content - deep level
~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/nested_content/level1/level2/deep.txt get depth
   2


.. _example_mv_test_22_2e:

Nested content - source top.txt cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/nested_content/top.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_2f:

Nested content - source mid.txt cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/nested_content/level1/mid.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_2g:

Nested content - source deep.txt cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/nested_content/level1/level2/deep.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_3a:

Chain move with content - A->B
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_b/chain_content.txt get
   {
       "origin": "repo_a",
       "content_hash": "abc123"
   }


.. _example_mv_test_22_3b:

Chain move with content - B->C
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_c/chain_content.txt get
   {
       "origin": "repo_a",
       "content_hash": "abc123"
   }


.. _example_mv_test_22_3c:

Chain move - origin preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_c/chain_content.txt get origin
   "repo_a"


.. _example_mv_test_22_3e:

Chain content - source A cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/chain_content.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_3f:

Chain content - source B cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_b/chain_content.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_4a:

Mixed dir - content file metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/mixed_content/with_content.txt get has_content
   true


.. _example_mv_test_22_4b:

Mixed dir - empty file metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/mixed_content/empty_file.txt get has_content
   false


.. _example_mv_test_22_4c:

Mixed dir - json file metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/mixed_content/data.json get type
   "json"


.. _example_mv_test_22_4e:

Mixed dir - source with\_content cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/mixed_content/with_content.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_4f:

Mixed dir - source empty\_file cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/mixed_content/empty_file.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_4g:

Mixed dir - source data.json cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/mixed_content/data.json get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_5a:

Rapid content moves - file 1
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/rapid_content1.txt get seq
   1


.. _example_mv_test_22_5b:

Rapid content moves - file 2
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/rapid_content2.txt get seq
   2


.. _example_mv_test_22_5c:

Rapid content moves - file 3
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/rapid_content3.txt get seq
   3


.. _example_mv_test_22_5e:

Rapid content - source file 1 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/rapid_content1.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_5f:

Rapid content - source file 2 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/rapid_content2.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_5g:

Rapid content - source file 3 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/rapid_content3.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_6a:

Large content dir - first file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/large_content_dir/file_1.txt get index
   1


.. _example_mv_test_22_6b:

Large content dir - middle file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/large_content_dir/file_8.txt get index
   8


.. _example_mv_test_22_6c:

Large content dir - last file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/large_content_dir/file_15.txt get index
   15


.. _example_mv_test_22_6e:

Large content dir - source file 1 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/large_content_dir/file_1.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_6f:

Large content dir - source file 8 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/large_content_dir/file_8.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_6g:

Large content dir - source file 15 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/large_content_dir/file_15.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_22_7:

Daemon alive after content file operations
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global

