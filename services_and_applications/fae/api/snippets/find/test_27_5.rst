A doubly nested array needs two brackets, not one

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a[][].b' 2>/dev/null
   file3.json
