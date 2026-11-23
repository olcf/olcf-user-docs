Pipe JSON containing shell variable expansion

.. code-block:: console

   $ echo "{\"dynamic\": \"$myvar\"}" | fae "pipe_variables.txt" set
   Variable expansion worked
