Recursive search with numeric comparison finds nested files

.. code-block:: console

   $ fae "find_test_dir" -r find 'price>10'
   subdir1/file4.txt
   subdir2/file6.txt
