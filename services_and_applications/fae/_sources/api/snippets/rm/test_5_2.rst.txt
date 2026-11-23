Perform multiple rm operations on the same nested structure

.. code-block:: console

   $ (cd "rm_attr_test_dir" && fae "nested.txt" get)
   Expected:
   {"data":{"active":true,"items":["a","c"]}}
   Actual:
   {"data":{"items":["a","c"],"active":true}}
