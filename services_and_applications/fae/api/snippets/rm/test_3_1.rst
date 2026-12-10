Remove an entire object from an array of objects

.. code-block:: console

   $ fae arrays.txt set '.users=[{"name": "Alice"}, {"name": "Bob"}, {"name": "Charlie"}]'

.. code-block:: console

   $ fae arrays.txt rm '.users[1]'

.. code-block:: console

   $ fae arrays.txt get
   {
       "users": [
           {
               "name": "Alice"
           },
           {
               "name": "Charlie"
           }
       ]
   }
