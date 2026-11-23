Pipe get output through wc for counting

.. code-block:: console

   $ fae "pipe_output.txt" get "long_text" | tr -d '"' | wc -c
   wc counted characters correctly
