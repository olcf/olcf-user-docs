Pipe get output through jq for processing

.. code-block:: console

   $ fae "pipe_output.txt" get | jq -r '.name'
   jq processed get output correctly
