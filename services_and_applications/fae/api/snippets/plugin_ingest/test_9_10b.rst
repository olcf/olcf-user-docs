A plan that routes cleanly runs without a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/example1.toml'; echo "exit=$?"
   5 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/site2/PaintRock_CSV_dd.csv: 'pressure' was not written by fae_essdive_dd; ingesting would replace it.
     Re-run with --force to replace it.
   Up to date, nothing written: 3 files (fae_csv)
   Up to date, nothing written: 1 file (fae_essdive_dd)
   Skipped, no plugin claims these extensions:
     .md              1 file
   Skipped by the plan: 1 path (rule 3)
   exit=0
