Pipe JSON string containing newline escapes

.. code-block:: console

   $ echo '{"multiline": "line1\nline2\nline3"}' | fae "pipe_newlines.txt" set
   Newline content piped correctly
