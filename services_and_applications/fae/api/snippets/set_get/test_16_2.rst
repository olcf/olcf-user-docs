Update single property without affecting others

.. code-block:: console

   $ fae "updates.txt" set 'b=20'

.. code-block:: console

   $ fae "updates.txt" get
   {
       "a": 1,
       "b": 20,
       "c": 3
   }
