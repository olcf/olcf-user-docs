Set and retrieve a 1000-character string

.. code-block:: console

   $ fae edge_cases.txt set "long=\"$(printf 'x%.0s' {1..1000})\""

.. code-block:: console

   $ fae edge_cases.txt get long | jq -r 'length'
   1000
