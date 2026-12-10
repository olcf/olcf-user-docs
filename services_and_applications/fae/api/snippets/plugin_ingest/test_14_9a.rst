A to that climbs out of the repository is an error, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae runs/r1 -r ingest --plan 'plans/escape.toml'; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/runs/r1/in/x.cfg: rule 1 adds to x.dat, which lies outside the repository: a to may not climb out of it.
   Up to date, nothing written: 1 file (fae_cfg)
   Skipped, no plugin claims these extensions:
     .dat             1 file
   exit=0
