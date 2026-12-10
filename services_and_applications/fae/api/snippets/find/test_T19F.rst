Find must report corrupt per-file metadata without leaking MetadataJSONException.

.. code-block:: console

   $ cd 'find_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./file2.txt find 'name == "banana"'; echo "exit=$?"
   ERROR .fae/metadata/user/00000000.json: malformed JSON, Expecting property name enclosed in double quotes at line 1, column 2
   WARNING 1 file(s) skipped, contain formatting errors or invalid metadata (run `fae status` to see which)
   exit=65
