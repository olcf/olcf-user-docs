Use jq to filter array elements

.. code-block:: console

   $ fae pipe_filter.txt set '{"numbers": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}'

.. code-block:: console

   $ fae pipe_filter.txt get numbers | jq '{filtered: [.[] | select(. > 5)]}' | fae pipe_filtered.txt set

.. code-block:: console

   $ fae pipe_filtered.txt get filtered
   [
       6,
       7,
       8,
       9,
       10
   ]
