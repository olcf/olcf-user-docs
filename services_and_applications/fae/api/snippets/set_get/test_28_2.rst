Pipe empty string to set (should handle gracefully)

.. code-block:: console

   $ echo '' | fae "pipe_empty_input.txt" set 2>/dev/null; fae "pipe_empty_input.txt" get "existing" 2>/dev/null
   "data"
