.. code-block:: console

   $ fae ./run.tlog ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/run.tlog: stored metadata came from fae_testplug 0.2.0; installed is 1.0.0.
     Re-run with --upgrade to replace it, or install fae_testplug 0.x.
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1
