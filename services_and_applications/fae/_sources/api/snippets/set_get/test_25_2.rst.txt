Pipe get output through grep for searching

.. code-block:: console

   $ fae "pipe_output.txt" get | grep -o '"name"'
   grep found pattern in get output
