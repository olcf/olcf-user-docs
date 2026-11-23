Transform get output with sed

.. code-block:: console

   $ fae "pipe_output.txt" get "name" | sed 's/test/modified/'
   sed transformation worked
