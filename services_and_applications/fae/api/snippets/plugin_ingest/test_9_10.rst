A plan that cannot be read is a refusal, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/syntax.toml'; echo "exit=$?"
   ERROR plans/syntax.toml:3: not valid TOML: Expected ']]' at the end of an array declaration (at line 3, column 7)
   exit=1
