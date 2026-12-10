A plan handing its plugins parameters and inputs runs without a traceback.

.. code-block:: console

   $ cd 'repo' && fae site -r ingest --plan 'plans/values.toml'; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/site/b.arg: fae_args needs parameter 'dem', input 'geoid_grid'; give them with --use fae_args --param NAME=VALUE / --input NAME=PATH, or in a plan rule.
   Files and Directories Ingested:
   - repo/site/a.arg using fae_args plugin
   Skipped, no plugin claims these extensions:
     .tif             1 file
   exit=0
