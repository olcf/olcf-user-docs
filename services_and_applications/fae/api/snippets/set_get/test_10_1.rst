Set and retrieve an array of objects

.. code-block:: console

   $ fae "objects_in_arrays.txt" set 'people=[{"name": "Alice", "age": 30}, {"name": "Bob", "age": 25}]'

.. code-block:: console

   $ fae "objects_in_arrays.txt" get "people"
   [
       {
           "name": "Alice",
           "age": 30
       },
       {
           "name": "Bob",
           "age": 25
       }
   ]
