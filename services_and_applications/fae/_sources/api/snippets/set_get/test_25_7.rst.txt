Process get numeric output with awk

.. code-block:: console

   $ fae "pipe_output.txt" get "number" | awk '{print $1 * 2}'
   awk calculation correct
