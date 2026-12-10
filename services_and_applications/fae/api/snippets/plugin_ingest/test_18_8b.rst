A rule routing a directory to a subtree plugin runs without a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan plans/packages.toml; echo "exit=$?"
   3 files matched for ingestion; 3 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/site/y_dd.csv: stored metadata came from fae_csv 0.1.0; installed is 1.0.0.
     Re-run with --upgrade to replace it, or install fae_csv 0.x.
   INFO .csv is claimed by fae_csv and fae_essdive_dd; chose fae_csv (first by name). Name one explicitly with --use.
   Up to date, nothing written: 1 file (fae_csv)
   Up to date, nothing written: 3 files (fae_sub)
   Skipped, no plugin claims these extensions:
     .toml            4 files
   exit=0
