find keeps searching past a damaged shard and exits 65 (partial results)

.. code-block:: console

   $ fae . find 'x==1'; echo "exit=$?"
   ERROR .fae/metadata/user/00000000.json: malformed JSON, Expecting property name enclosed in double quotes at line 8, column 47
   WARNING 3 file(s) skipped, contain formatting errors or invalid metadata (run `fae status` to see which)
   exit=65
