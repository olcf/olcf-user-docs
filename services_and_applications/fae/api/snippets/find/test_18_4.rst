All deleted files' metadata remains in .fae directory

.. code-block:: console

   $ fae "persist_test_dir" -r find 'project=="alpha" or project=="beta"'
   persist_test_dir/doc1.txt
   persist_test_dir/doc2.txt
   persist_test_dir/doc3.txt
