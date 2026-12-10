A plan merging many sources runs without a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/example5.toml'; echo "exit=$?"
   11 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/B/run7/summary.txt using fae_text plugin
   Up to date, nothing written: 7 files (fae_text)
   exit=0
