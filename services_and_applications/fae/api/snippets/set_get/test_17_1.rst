Set JSON with unquoted keys (relaxed format)

.. code-block:: console

   $ fae "json_formats.txt" set '{ name: "test", value: 42 }'

.. code-block:: console

   $ fae "json_formats.txt" get "name"
   "test"
