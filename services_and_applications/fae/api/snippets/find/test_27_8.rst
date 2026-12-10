The cache must agree on the path shape it indexes directly

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae find_test_dir -r find 'nest.a.b' 2>/dev/null

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b' 2>/dev/null
