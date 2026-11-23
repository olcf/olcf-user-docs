Remove a top-level key that contains nested children

.. code-block:: console

   $ (cd "rm_attr_test_dir" && fae "nested.txt" get)
   Expected:
   {"name":"test"}
   Actual:
   {"name":"test"}
