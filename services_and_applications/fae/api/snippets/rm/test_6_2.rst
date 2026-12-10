Remove emoji element from array

.. code-block:: console

   $ fae fruits.txt set '.icons=["🍎", "🍌", "🍇"]'

.. code-block:: console

   $ fae fruits.txt rm '.icons[0]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "icons": [
           "🍌",
           "🍇"
       ]
   }
