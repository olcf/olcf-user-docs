Set and retrieve nested arrays

.. code-block:: console

   $ fae "arrays.txt" set 'nested=[[1, 2], [3, 4], [5, 6]]'

.. code-block:: console

   $ fae "arrays.txt" get "nested"
   [
       [
           1,
           2
       ],
       [
           3,
           4
       ],
       [
           5,
           6
       ]
   ]
