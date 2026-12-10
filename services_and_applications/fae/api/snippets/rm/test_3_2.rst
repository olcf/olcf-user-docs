Remove a specific property from an object that is inside an array

.. code-block:: console

   $ fae arrays.txt set '.people=[{"name": "Alice", "age": 30}, {"name": "Bob", "age": 25}]'

.. code-block:: console

   $ fae arrays.txt rm '.people[0].age'

.. code-block:: console

   $ fae arrays.txt get
   {
       "people": [
           {
               "name": "Alice"
           },
           {
               "name": "Bob",
               "age": 25
           }
       ]
   }
