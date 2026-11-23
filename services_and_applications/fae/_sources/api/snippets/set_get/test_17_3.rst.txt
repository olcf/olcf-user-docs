Set JSON with trailing commas (if supported)

.. code-block:: console

   $ fae "json_formats.txt" set '{ "item1": 1, "item2": 2, }'

.. code-block:: console

   $ fae "json_formats.txt" get "item1"
   1
