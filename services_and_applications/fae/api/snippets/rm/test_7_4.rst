Using .array.0 instead of .array[0] should fail with helpful message

.. code-block:: console

   $ fae fruits.txt set '.numbers=[1, 2, 3]'

.. code-block:: console

   $ fae fruits.txt rm '.numbers.0' 2>&1; echo "exit=$?"
   ERROR Invalid path: numeric key '.0' must use bracket notation '[0]'
   exit=1

.. code-block:: console

   $ fae fruits.txt get
   {
       "numbers": [
           1,
           2,
           3
       ]
   }
