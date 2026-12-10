Attempting to remove at index beyond array length should fail

.. code-block:: console

   $ fae fruits.txt set '.items=["a", "b"]'

.. code-block:: console

   $ fae fruits.txt rm '.items[10]' 2>&1; echo "exit=$?"
   ERROR Invalid list index: attempt to remove index 10 from ['a', 'b'] which is of length 2
   exit=1

.. code-block:: console

   $ fae fruits.txt get
   {
       "items": [
           "a",
           "b"
       ]
   }
