All metadata remains after all files deleted

.. code-block:: console

   $ fae "orphan_test_dir" -r find 'type=="temporary" or type=="permanent"'
   orphan_test_dir/temp1.txt
   orphan_test_dir/temp2.txt
