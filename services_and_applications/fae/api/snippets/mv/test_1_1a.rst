Move file to repo B

.. code-block:: console

   $ fae repo_a/file1.txt get
   {
       "name": "test_file",
       "value": 42
   }

.. code-block:: console

   $ mv repo_a/file1.txt repo_b/file1.txt
