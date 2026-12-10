Perform multiple rm operations on the same nested structure

.. code-block:: console

   $ fae nested.txt set '.data.items=["a", "b", "c"]'

.. code-block:: console

   $ fae nested.txt set '.data.count=3'

.. code-block:: console

   $ fae nested.txt set '.data.active=true'

.. code-block:: console

   $ fae nested.txt rm '.data.items[1]'

.. code-block:: console

   $ fae nested.txt rm '.data.count'

.. code-block:: console

   $ fae nested.txt get
   {
       "data": {
           "items": [
               "a",
               "c"
           ],
           "active": true
       }
   }
