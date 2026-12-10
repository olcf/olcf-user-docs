file2.txt also matches, but it was not piped in

.. code-block:: console

   $ printf 'file1.txt\nfile3.json\n' | fae - find 'category=="fruit"'
   file1.txt
