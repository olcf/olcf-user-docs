Run from a subdirectory, the results are relative to it

.. code-block:: console

   $ (cd subdir1 && printf '.\n' | fae - -r find 'price > 1')
   file4.txt
   nested/file5.txt
