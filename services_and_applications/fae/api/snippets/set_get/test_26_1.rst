Transform data with jq calculations

.. code-block:: console

   $ echo '{"a": 1, "b": 2, "c": 3}' | jq '{sum: (.a + .b + .c)}' | fae pipe_chain.txt set

.. code-block:: console

   $ fae pipe_chain.txt get sum
   6
