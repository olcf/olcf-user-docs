Update value only if condition is met

.. code-block:: console

   $ fae pipe_conditional.txt set '{"count": 5, "threshold": 10}'

.. code-block:: console

   $ fae pipe_conditional.txt get | jq 'if .count < .threshold then .count = .count + 1 else . end' | fae pipe_conditional.txt set

.. code-block:: console

   $ fae pipe_conditional.txt get count
   6
