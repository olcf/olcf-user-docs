Removing one key should not affect sibling keys

.. code-block:: console

   $ (cd "rm_attr_test_dir" && fae "nested.txt" get)
   Expected:
   {"user":{"profile":{"name":"John"},"settings":{"notify":true}}}
   Actual:
   {"user":{"profile":{"name":"John"},"settings":{"notify":true}}}
