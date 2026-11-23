Use -r on subdirectory to search it and all nested directories

.. code-block:: console

   $ fae "subdir1" -r find 'price>5'
   subdir1/file4.txt
   subdir1/nested/file5.txt
