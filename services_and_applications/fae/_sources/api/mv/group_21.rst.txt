.. _examples_mv_group_21:

Files With Content - Move Detection
===================================

Tests that files with actual content (not just empty test files) have both
their content and metadata preserved correctly through moves.

DESIGN DECISIONS:

- File content is handled by the filesystem's mv command, not the daemon
- The daemon only handles metadata transfer; content transfer is orthogonal
- All file types should work: text, JSON, scripts, binary-like, etc.
- Content integrity must be verified alongside metadata integrity
- Empty files and files with content should behave identically for metadata

This test group verifies the end-to-end experience: real files with real
content and real metadata, moved between repositories.


.. _example_mv_test_21_1a:

File with content - metadata moved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.1a File with content - metadata moved

**Command:**

.. code-block:: console

   $ fae repo_b/content_file.txt get
   {
       "author": "John Doe",
       "has_content": true
   }


.. _example_mv_test_21_1b:

File with content - author preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.1b File with content - author preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_b/content_file.txt get author
   "John Doe"


.. _example_mv_test_21_1c:

File content preserved after move
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.1c File content preserved after move


.. _example_mv_test_21_1d:

Content file - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.1d Content file - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/content_file.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_21_2a:

Large file - metadata moved
~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.2a Large file - metadata moved

**Command:**

.. code-block:: console

   $ fae repo_b/large_content.txt get
   {
       "line_count": 500,
       "type": "log"
   }


.. _example_mv_test_21_2b:

Large file - line\_count preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.2b Large file - line\_count preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_b/large_content.txt get line_count
   500


.. _example_mv_test_21_2c:

Large file content preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.2c Large file content preserved


.. _example_mv_test_21_2d:

Large content - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.2d Large content - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/large_content.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_21_3a:

JSON file - metadata moved
~~~~~~~~~~~~~~~~~~~~~~~~~~

21.3a JSON file - metadata moved

**Command:**

.. code-block:: console

   $ fae repo_b/data.json get
   {
       "schema_version": "1.0",
       "validated": true
   }


.. _example_mv_test_21_3b:

JSON file - schema\_version preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.3b JSON file - schema\_version preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_b/data.json get schema_version
   "1.0"


.. _example_mv_test_21_3c:

JSON file content preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.3c JSON file content preserved


.. _example_mv_test_21_3d:

JSON file - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~

21.3d JSON file - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/data.json get; echo "exit=$?"
   exit=3


.. _example_mv_test_21_4a:

Script file - metadata moved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.4a Script file - metadata moved

**Command:**

.. code-block:: console

   $ fae repo_b/script.sh get
   {
       "interpreter": "bash",
       "executable": true
   }


.. _example_mv_test_21_4b:

Script file - interpreter preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.4b Script file - interpreter preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_b/script.sh get interpreter
   "bash"


.. _example_mv_test_21_4c:

Script content preserved
~~~~~~~~~~~~~~~~~~~~~~~~

21.4c Script content preserved


.. _example_mv_test_21_4d:

Script file - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.4d Script file - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/script.sh get; echo "exit=$?"
   exit=3


.. _example_mv_test_21_5a:

Special content file - metadata moved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.5a Special content file - metadata moved

**Command:**

.. code-block:: console

   $ fae repo_b/special_content.txt get
   {
       "has_unicode": true,
       "has_emoji": true
   }


.. _example_mv_test_21_5b:

Special content - has\_unicode preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.5b Special content - has\_unicode preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_b/special_content.txt get has_unicode
   true


.. _example_mv_test_21_5c:

Unicode content preserved
~~~~~~~~~~~~~~~~~~~~~~~~~

21.5c Unicode content preserved


.. _example_mv_test_21_5d:

Special content - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.5d Special content - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/special_content.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_21_6a:

CSV file - metadata moved
~~~~~~~~~~~~~~~~~~~~~~~~~

21.6a CSV file - metadata moved

**Command:**

.. code-block:: console

   $ fae repo_b/data.csv get
   {
       "row_count": 3,
       "has_header": true
   }


.. _example_mv_test_21_6b:

CSV file - row\_count preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.6b CSV file - row\_count preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_b/data.csv get row_count
   3


.. _example_mv_test_21_6c:

CSV content preserved
~~~~~~~~~~~~~~~~~~~~~

21.6c CSV content preserved


.. _example_mv_test_21_6d:

CSV file - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~

21.6d CSV file - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/data.csv get; echo "exit=$?"
   exit=3


.. _example_mv_test_21_7a:

Tiny file - metadata moved
~~~~~~~~~~~~~~~~~~~~~~~~~~

21.7a Tiny file - metadata moved

**Command:**

.. code-block:: console

   $ fae repo_b/tiny.txt get
   {
       "size": "tiny"
   }


.. _example_mv_test_21_7b:

Tiny file - size preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~

21.7b Tiny file - size preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_b/tiny.txt get size
   "tiny"


.. _example_mv_test_21_7c:

Tiny file content preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.7c Tiny file content preserved


.. _example_mv_test_21_7d:

Tiny file - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~

21.7d Tiny file - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/tiny.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_21_8a:

Binary-like file - metadata moved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.8a Binary-like file - metadata moved

**Command:**

.. code-block:: console

   $ fae repo_b/binary_like.dat get
   {
       "encoding": "base64",
       "mime_type": "application/octet-stream"
   }


.. _example_mv_test_21_8b:

Binary-like file - encoding preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.8b Binary-like file - encoding preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_b/binary_like.dat get encoding
   "base64"


.. _example_mv_test_21_8c:

Binary-like file - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.8c Binary-like file - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/binary_like.dat get; echo "exit=$?"
   exit=3


.. _example_mv_test_21_9a:

Whitespace file - metadata moved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.9a Whitespace file - metadata moved

**Command:**

.. code-block:: console

   $ fae repo_b/whitespace.txt get
   {
       "content_type": "whitespace"
   }


.. _example_mv_test_21_9b:

Whitespace file - content\_type preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.9b Whitespace file - content\_type preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_b/whitespace.txt get content_type
   "whitespace"


.. _example_mv_test_21_9c:

Whitespace file - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

21.9c Whitespace file - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/whitespace.txt get; echo "exit=$?"
   exit=3

