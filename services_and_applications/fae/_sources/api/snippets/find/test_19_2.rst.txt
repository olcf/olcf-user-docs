Single deleted file's metadata remains findable

.. code-block:: console

   $ fae "orphan_test_dir" -r find 'type=="temporary"'
   orphan_test_dir/temp1.txt
