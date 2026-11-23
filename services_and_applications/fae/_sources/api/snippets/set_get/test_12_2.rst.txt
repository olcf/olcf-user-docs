Use hyphen in key name (requires quotes)

.. code-block:: console

   $ fae "special_keys.txt" set '{ "last-name": "Doe" }'

.. code-block:: console

   $ fae "special_keys.txt" get
   {
       "first_name": "John",
       "last-name": "Doe"
   }
   Output contains expected substring
