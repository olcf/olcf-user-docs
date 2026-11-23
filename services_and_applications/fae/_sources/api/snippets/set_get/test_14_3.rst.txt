Set string containing newline character

.. code-block:: console

   $ fae "whitespace.txt" set 'multiline="line1\nline2"'

.. code-block:: console

   $ fae "whitespace.txt" get "multiline"
   "line1\nline2"
   Output contains expected substring
