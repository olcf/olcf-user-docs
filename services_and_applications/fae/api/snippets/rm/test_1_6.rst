Will remove an item from the array and indexing backwards.

.. code-block:: console

   $ fae fruits.txt set '.items=["a", "b", "c", "d"]'

.. code-block:: console

   $ fae fruits.txt rm '.items[-2]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "items": [
           "a",
           "b",
           "d"
       ]
   }
