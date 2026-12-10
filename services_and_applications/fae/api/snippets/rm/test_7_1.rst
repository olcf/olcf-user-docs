Attempting to remove a key that doesn't exist should fail

.. code-block:: console

   $ fae fruits.txt set '.name="apple"'

.. code-block:: console

   $ fae fruits.txt rm '.nonexistent' 2>&1; echo "exit=$?"
   ERROR Key not found: nonexistent
   exit=1

.. code-block:: console

   $ fae fruits.txt get
   {
       "name": "apple"
   }
