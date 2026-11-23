Use jq to filter array elements

.. code-block:: console

   $ get numbers | jq '[.[] | select(. > 5)]' | set filtered
   Array filtered correctly
