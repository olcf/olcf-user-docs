Attempting to remove from a path that doesn't exist should fail

.. code-block:: console

   $ fae fruits.txt set '.a.b="value"'

.. code-block:: console

   $ fae fruits.txt rm '.a.x.y' 2>&1; echo "exit=$?"
   ERROR Key not found: x
   exit=1

.. code-block:: console

   $ fae fruits.txt get
   {
       "a": {
           "b": "value"
       }
   }
