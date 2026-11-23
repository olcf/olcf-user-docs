Remove a specific property from an object that is inside an array

.. code-block:: console

   $ (cd "rm_attr_test_dir" && fae "arrays.txt" get)
   Expected:
   {"people":[{"name":"Alice"},{"name":"Bob","age":25}]}
   Actual:
   {"people":[{"name":"Alice"},{"name":"Bob","age":25}]}
