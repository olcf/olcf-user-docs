Set JSON with single-quoted string values

.. code-block:: console

   $ fae "json_formats.txt" set "{ flavor: 'vanilla' }"

.. code-block:: console

   $ fae "json_formats.txt" get "flavor"
   "vanilla"
