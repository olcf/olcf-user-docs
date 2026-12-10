.. code-block:: console

   $ fae site/x.csv ingest --plan plans/dd.toml; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/site/x.csv: stored metadata came from fae_csv 0.1.0; installed is 1.0.0.
     Re-run with --upgrade to replace it, or install fae_csv 0.x.
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1
