Attempt to pipe to non-existent path

.. code-block:: console

   $ echo '{"test": 1}' | fae "/nonexistent/path/file.txt" set 2>&1
   File is not in a fae repo /nonexistent/path/file.txt
   Info test - output: File is not in a fae repo /nonexistent/path/file.txt
