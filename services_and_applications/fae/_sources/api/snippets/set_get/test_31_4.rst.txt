Transform metadata to CSV via jq

.. code-block:: console

   $ fae get | jq -r 'to_entries | .[] | "\(.key),\(.value)"'
   CSV export successful
