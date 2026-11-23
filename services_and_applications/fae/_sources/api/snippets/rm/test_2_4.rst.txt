Removing the only child key leaves an empty parent object

.. code-block:: console

   $ (cd "rm_attr_test_dir" && fae "nested.txt" get)
   Expected:
   {"empty":{}}
   Actual:
   {"empty":{}}
