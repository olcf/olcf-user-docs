Recursive search finds both existing files and orphaned metadata

.. code-block:: console

   $ fae "orphan_test_dir" -r find 'expire_days>=0'
   orphan_test_dir/temp1.txt
   orphan_test_dir/temp2.txt
