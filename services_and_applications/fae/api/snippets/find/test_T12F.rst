A query-parser failure in find must not expose MetadataQueryException.

.. code-block:: console

   $ cd 'find_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./file1.txt find 'foo =='; echo "exit=$?"
   ERROR invalid expression '['.foo', <QueryOperator.EQUAL_TO: '=='>]' conditional ends with operator .foo
   exit=1
