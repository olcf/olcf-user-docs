Set string containing tab character

.. code-block:: console

   $ fae "whitespace.txt" set 'tabbed="hello\tworld"'

.. code-block:: console

   $ fae "whitespace.txt" get "tabbed"
   "hello\tworld"
   Output contains expected substring
