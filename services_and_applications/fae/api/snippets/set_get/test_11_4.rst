Retrieve array from within nested structure

.. code-block:: console

   $ fae "complex.txt" get "company.departments[0].employees"
   [
       {
           "name": "Alice",
           "level": 3
       },
       {
           "name": "Bob",
           "level": 6
       }
   ]
