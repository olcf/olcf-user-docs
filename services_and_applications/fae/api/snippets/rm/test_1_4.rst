After removing [0], the array shifts so removing [1] removes what was [2]

.. code-block:: console

   $ fae fruits.txt set '.my.favorite.color=["green", "red", "yellow"]'

.. code-block:: console

   $ fae fruits.txt rm '.my.favorite.color[0]'

.. code-block:: console

   $ fae fruits.txt rm '.my.favorite.color[1]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "my": {
           "favorite": {
               "color": [
                   "red"
               ]
           }
       }
   }
