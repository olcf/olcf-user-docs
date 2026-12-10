.. code-block:: console

   $ fae . -r ingest --plan plans/dd.toml; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   Up to date, nothing written: 1 file (fae_csv)
   Up to date, nothing written: 1 file (fae_essdive_dd)
   Skipped, no plugin claims these extensions:
     .jpg             1 file
     .toml            3 files
     .txt             1 file
   exit=0
