nest.a.b == 1 must match the OBJECT shape and not the array-nested one, so

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b == 1' 2>/dev/null
   file1.txt
