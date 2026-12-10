Remove the first element from a simple array using index [0]

.. code-block:: console

   $ fae fruits.txt set '.colors=["red", "green", "blue"]'

.. code-block:: console

   $ fae fruits.txt rm '.colors[0]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "colors": [
           "green",
           "blue"
       ]
   }
