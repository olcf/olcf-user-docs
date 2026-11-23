Complex queries work on orphaned metadata

.. code-block:: console

   $ fae "persist_test_dir" -r find 'project=="alpha" and priority>1'
   persist_test_dir/doc3.txt
