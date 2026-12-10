nest.a[].b must not reach through [[{...}]]

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a[].b == 1' 2>/dev/null | grep file3
