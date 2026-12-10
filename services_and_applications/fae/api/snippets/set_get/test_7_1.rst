Set and retrieve a simple JSON object

.. code-block:: console

   $ fae "objects.txt" set '{ "name": "John", "age": 30 }'

.. code-block:: console

   $ fae "objects.txt" get
   {
       "name": "John",
       "age": 30
   }
