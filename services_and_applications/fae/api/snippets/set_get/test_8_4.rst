Retrieve complete nested object hierarchy

.. code-block:: console

   $ fae "nested.txt" get "a"
   {
       "b": {
           "c": {
               "d": {
                   "e": {
                       "f": "deep"
                   }
               }
           }
       }
   }
