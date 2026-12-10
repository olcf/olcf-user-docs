Every file find matches gets the key; paths go through stdin

.. code-block:: console

   $ fae stdin -r find '.status == "failed"' | fae - set retry=true

.. code-block:: console

   $ printf 'stdin/a b.txt\nstdin/c.txt\n' | fae - get --paths retry
   [
       {
           "stdin/a b.txt": true
       },
       {
           "stdin/c.txt": true
       }
   ]
