Pipe JSON containing shell metacharacters

.. code-block:: console

   $ echo '{"special": "test $VAR..."}' | fae "pipe_shell_chars.txt" set
   Shell chars preserved
