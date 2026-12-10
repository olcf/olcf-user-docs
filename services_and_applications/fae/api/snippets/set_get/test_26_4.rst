Combine metadata from two files into one

.. code-block:: console

   $ fae pipe_merge1.txt set '{"from_file1": "data1"}'

.. code-block:: console

   $ fae pipe_merge2.txt set '{"from_file2": "data2"}'

.. code-block:: console

   $ jq -s '.[0] * .[1]' <(fae pipe_merge1.txt get) <(fae pipe_merge2.txt get) | fae pipe_merged.txt set

.. code-block:: console

   $ fae pipe_merged.txt get
   {
       "from_file1": "data1",
       "from_file2": "data2"
   }
