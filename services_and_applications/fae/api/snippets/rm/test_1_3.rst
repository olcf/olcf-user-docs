Remove an element from the middle of an array

.. code-block:: console

   $ fae fruits.txt set '.colors=["red", "green", "blue"]'

.. code-block:: console

   $ fae fruits.txt rm '.colors[1]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "colors": [
           "red",
           "blue"
       ]
   }
