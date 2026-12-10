A run handing over parameters and inputs finishes without a traceback.

.. code-block:: console

   $ cd 'repo' && fae a.arg ingest --use fae_args --param dem=uav --input geoid_grid=grids/g.tif; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/a.arg using fae_args plugin
   exit=0
