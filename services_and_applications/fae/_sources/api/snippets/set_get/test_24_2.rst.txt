Pipe nested JSON object via stdin

.. code-block:: console

   $ echo '{"user": {"name": "Alice"...}}' | fae "pipe_complex.txt" set
   Complex piped JSON set correctly
