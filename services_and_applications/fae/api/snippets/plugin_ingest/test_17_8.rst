The README's worked plan runs without a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/uas.toml'; echo "exit=$?"
   7 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/site1/other_dd.csv using fae_essdive_dd plugin
   Up to date, nothing written: 2 files (fae_cfg)
   Up to date, nothing written: 1 file (fae_csv)
   Up to date, nothing written: 1 file (fae_ess_uas)
   Up to date, nothing written: 1 file (fae_essdive_dd)
   Up to date, nothing written: 1 file (fae_info)
   Skipped, no plugin claims these extensions:
     .dat             1 file
     .tif             1 file
   Skipped by the plan: 1 path (rule 3)
   exit=0
