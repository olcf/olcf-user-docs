One ERROR for the one damaged file, naming it and the position -- not one per document in it

.. code-block:: console

   $ fae . find 'x==1' 2>&1
   ERROR .fae/metadata/user/00000000.json: malformed JSON, Expecting property name enclosed in double quotes at line 8, column 47
   WARNING 3 file(s) skipped, contain formatting errors or invalid metadata (run `fae status` to see which)
