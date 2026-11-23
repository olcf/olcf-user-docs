Update value only if condition is met

.. code-block:: console

   $ get | jq 'if count < threshold then count+1' | set
   Conditional update worked
