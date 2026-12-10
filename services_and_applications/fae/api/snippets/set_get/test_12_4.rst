Use dots in key name (needs a quoted segment such as ."dotted.key" or JSON object syntax)

.. code-block:: console

   $ fae "special_keys.txt" set '{ "dotted.key": "value" }'

.. code-block:: console

   $ fae "special_keys.txt" get
   {
       "first_name": "John",
       "last-name": "Doe",
       "123key": "value",
       "dotted.key": "value"
   }
