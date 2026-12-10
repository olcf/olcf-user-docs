With -r flag, nested files are included in search

.. code-block:: console

   $ fae "find_test_dir" -r find 'category=="vegetable"'
   file3.json
   subdir1/nested/file5.txt
