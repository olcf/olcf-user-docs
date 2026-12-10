.. code-block:: console

   $ fae . -r ingest --plan plans/missing.toml; echo "exit=$?"
   ERROR repo/plans/missing.toml: cannot be read: No such file or directory
   exit=1
