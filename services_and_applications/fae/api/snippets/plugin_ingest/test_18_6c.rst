.. code-block:: console

   $ fae . -r ingest --plan plans/bad.toml; echo "exit=$?"
   ERROR repo/plans/bad.toml:4: rule 1: unknown key 'matches'
   exit=1
