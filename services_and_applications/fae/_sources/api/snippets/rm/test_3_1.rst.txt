Remove an entire object from an array of objects

.. code-block:: console

   $ (cd "rm_attr_test_dir" && fae "arrays.txt" get)
   Expected:
   {"users":[{"name":"Alice"},{"name":"Charlie"}]}
   Actual:
   {"users":[{"name":"Alice"},{"name":"Charlie"}]}
