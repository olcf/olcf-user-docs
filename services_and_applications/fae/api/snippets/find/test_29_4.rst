The second find searches only what the first one matched

.. code-block:: console

   $ fae . -r find 'category=="fruit"' | fae - find 'price > 10'
   subdir1/file4.txt
   subdir2/file6.txt
