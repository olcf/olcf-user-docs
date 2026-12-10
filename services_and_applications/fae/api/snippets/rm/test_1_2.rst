Remove the last element from an array using its index

.. code-block:: console

   $ fae fruits.txt set '.colors=["red", "green", "blue"]'

.. code-block:: console

   $ fae fruits.txt rm '.colors[2]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "colors": [
           "red",
           "green"
       ]
   }
