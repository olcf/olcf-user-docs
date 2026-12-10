Attempt to set invalid JSON

.. code-block:: console

   $ fae "errors.txt" set 'invalid json {{{{' 2>&1
   ERROR Unrecognized assignment syntax, missing ':' or '=' followed by value in invalid json {{{{
