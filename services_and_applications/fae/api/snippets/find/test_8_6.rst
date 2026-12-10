When mixing files and directories without -r, the files are searched and the directory's contents are not

.. code-block:: console

   $ fae "file1.txt" "subdir1" find 'category=="fruit"'
   file1.txt
