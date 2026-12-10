Metadata remains findable after files are deleted (no fae rm called)

.. code-block:: console

   $ fae "persist_test_dir" -r find 'project=="alpha"'
   persist_test_dir/doc1.txt
   persist_test_dir/doc3.txt
