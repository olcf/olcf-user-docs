Pipe JSON with escaped characters

.. code-block:: console

   $ echo '{"path": "/usr/local/bin"...}' | fae "pipe_escaped.txt" set
   Escaped content piped correctly
