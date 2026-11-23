Remove element from array that is deeply nested in object hierarchy

.. code-block:: console

   $ (cd "rm_attr_test_dir" && fae "nested.txt" get)
   Expected:
   {"config":{"settings":{"themes":["light","auto"],"version":2}}}
   Actual:
   {"config":{"settings":{"themes":["light","auto"],"version":2}}}
