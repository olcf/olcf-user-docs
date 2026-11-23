Attempt to pipe invalid JSON to set

.. code-block:: console

   $ echo 'not valid json {{{' | fae "pipe_errors.txt" set 2>&1
   Unrecognized assignment syntax, missing ':' or '=' followed by value in not valid json {{{
   Info test - output: Unrecognized assignment syntax, missing ':' or '=' followed by value in not valid json {{{
