Verify metadata doesn't leak between files

.. code-block:: console

   $ fae "multi2.txt" get "unique" 2>&1 || echo ''
   null
   Output contains expected substring
