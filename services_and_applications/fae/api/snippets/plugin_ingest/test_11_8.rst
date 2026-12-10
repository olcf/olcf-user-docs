A plan with scopes runs without a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/example3.toml'; echo "exit=$?"
   5 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   INFO .las is claimed by fae_las and fae_lidar; chose fae_las (first by name). Name one explicitly with --use.
   Up to date, nothing written: 1 file (fae_geotiff)
   Up to date, nothing written: 2 files (fae_las)
   Up to date, nothing written: 2 files (fae_lidar)
   Skipped, no plugin claims these extensions:
     .csv             4 files
   exit=0
