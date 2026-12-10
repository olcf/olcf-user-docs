Will remove an item from the end of the array.

.. code-block:: console

   $ fae fruits.txt set '.items=["a", "b", "c", "d"]'

.. code-block:: console

   $ fae fruits.txt rm '.items[-1]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "items": [
           "a",
           "b",
           "c"
       ]
   }
