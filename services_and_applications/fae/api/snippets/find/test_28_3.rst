The warning counting skipped files is unchanged

.. code-block:: console

   $ fae . find 'x==1' 2>&1
   ERROR .fae/metadata/user/00000000.json: malformed JSON, Expecting property name enclosed in double quotes at line 8, column 47
   WARNING 3 file(s) skipped, contain formatting errors or invalid metadata (run `fae status` to see which)
