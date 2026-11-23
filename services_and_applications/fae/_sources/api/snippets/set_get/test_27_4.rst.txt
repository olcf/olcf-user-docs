Pipe JSON with 100-element array

.. code-block:: console

   $ echo '{"large": [1..100]}' | fae "pipe_large.txt" set
   Large array piped and accessible
