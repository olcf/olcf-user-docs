A plan naming its bases runs without a traceback.

.. code-block:: console

   $ cd 'repo' && fae runs -r ingest --plan 'plans/sidecar.toml'; echo "exit=$?"
   4 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   Up to date, nothing written: 4 files (fae_cfg)
   exit=0
