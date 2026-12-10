Remove null value from array

.. code-block:: console

   $ fae fruits.txt set '.values=[1, null, 3]'

.. code-block:: console

   $ fae fruits.txt rm '.values[1]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "values": [
           1,
           3
       ]
   }
