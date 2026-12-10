fae - rm removes the key from each piped path

.. code-block:: console

   $ printf 'stdin/c.txt\n' | fae - rm mix

.. code-block:: console

   $ fae stdin/c.txt get mix; echo "exit=$?"
   exit=3
