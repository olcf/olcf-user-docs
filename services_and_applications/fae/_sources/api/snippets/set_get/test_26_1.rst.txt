Transform data with jq calculations

.. code-block:: console

   $ echo '{...}' | jq '{sum: (.a + .b + .c)}' | fae "pipe_chain.txt" set
   jq sum calculation correct
