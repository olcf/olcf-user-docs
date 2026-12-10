fae stdin/c.txt - set uses both the typed path and the piped one

.. code-block:: console

   $ printf 'stdin/d.txt\n' | fae stdin/c.txt - set mix=1

.. code-block:: console

   $ printf 'stdin/c.txt\nstdin/d.txt\n' | fae - get --paths mix
   [
       {
           "stdin/c.txt": 1
       },
       {
           "stdin/d.txt": 1
       }
   ]
