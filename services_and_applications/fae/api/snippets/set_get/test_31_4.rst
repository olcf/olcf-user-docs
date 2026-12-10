Transform metadata to CSV via jq

.. code-block:: console

   $ fae pipe_export.txt set '{"name": "test", "value": 123, "active": true}'

.. code-block:: console

   $ fae pipe_export.txt get | jq -r 'to_entries | .[] | "\(.key),\(.value)"'
   name,test
   value,123
   active,true
