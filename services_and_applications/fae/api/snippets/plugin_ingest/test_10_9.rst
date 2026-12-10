A plan that claims directories runs without a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/example2.toml'; echo "exit=$?"
   3 files matched for ingestion; 3 parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/Old/b.las using fae_las plugin
   Up to date, nothing written: 1 file (fae_las)
   Up to date, nothing written: 1 file (fae_pkg)
   Skipped, no plugin claims these extensions:
     (none)           1 file
     .csv             1 file
   exit=0
