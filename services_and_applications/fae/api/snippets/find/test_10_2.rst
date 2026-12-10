Malformed query syntax should fail gracefully

.. code-block:: console

   $ fae 'file1.txt' find 'invalid query >>>'; echo "exit=$?"
   ERROR invalid expression .invalid query >>>, operator has already been found forbidden characters found > after >, only a single operator is supported in each conditional.
   exit=1
