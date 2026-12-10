A plugin that exits non-zero after printing records must fail without a traceback.

.. code-block:: console

   $ cd 'repo' && fae crash ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/crash (plugin fae_subtree): Plugin fae_subtree failed: boom
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1
