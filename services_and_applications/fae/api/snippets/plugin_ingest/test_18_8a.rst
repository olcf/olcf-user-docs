A plan that re-routes an ingested file is a refusal, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae site -r ingest --plan plans/all_csv.toml; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/site/y_dd.csv: stored metadata came from fae_csv 0.1.0; installed is 1.0.0.
     Re-run with --upgrade to replace it, or install fae_csv 0.x.
   Up to date, nothing written: 1 file (fae_csv)
   exit=0
