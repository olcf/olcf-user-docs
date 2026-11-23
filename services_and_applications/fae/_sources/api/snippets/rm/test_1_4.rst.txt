After removing [0], the array shifts so removing [1] removes what was [2]

.. code-block:: console

   $ (cd "rm_attr_test_dir" && fae "fruits.txt" get)
   Expected:
   {"my":{"favorite":{"color":["red"]}}}
   Actual:
   {"my":{"favorite":{"color":["red"]}}}
