Merge JSON from multiple sources

.. code-block:: console

   $ jq -s 'add' <(echo '{"a": 1}') <(echo '{"b": 2}') | fae proc_sub_combine.txt set

.. code-block:: console

   $ fae proc_sub_combine.txt get
   {
       "a": 1,
       "b": 2
   }
