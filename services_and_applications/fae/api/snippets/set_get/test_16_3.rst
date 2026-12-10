Add new property without affecting existing ones

.. code-block:: console

   $ fae "updates.txt" set 'd=4'

.. code-block:: console

   $ fae "updates.txt" get
   {
       "a": 1,
       "b": 20,
       "c": 3,
       "d": 4
   }
