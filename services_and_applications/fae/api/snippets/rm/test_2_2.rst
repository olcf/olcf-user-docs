Remove an entire nested object branch

.. code-block:: console

   $ fae nested.txt set '.x.y.z="deep"'

.. code-block:: console

   $ fae nested.txt set '.x.w="shallow"'

.. code-block:: console

   $ fae nested.txt rm '.x.y'

.. code-block:: console

   $ fae nested.txt get
   {
       "x": {
           "w": "shallow"
       }
   }
