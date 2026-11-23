Numeric queries work on orphaned metadata

.. code-block:: console

   $ fae "orphan_test_dir" -r find 'expire_days>0'
   orphan_test_dir/temp1.txt
