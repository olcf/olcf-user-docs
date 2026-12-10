.. code-block:: console

   $ fae ./pinned.tlog ingest --use 'fae_testplug>=1.0'; echo "exit=$?"
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/pinned.tlog: fae_testplug 0.1.0 is installed in repo; --use asked for fae_testplug>=1.0.
     Install the version asked for there: cd repo && fae plugin install <path>
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1
