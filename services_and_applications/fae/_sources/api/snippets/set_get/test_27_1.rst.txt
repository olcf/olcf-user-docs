Pipe JSON containing Unicode characters

.. code-block:: console

   $ echo '{"greeting": "こんにちは"...}' | fae "pipe_special.txt" set
   Unicode piped correctly
