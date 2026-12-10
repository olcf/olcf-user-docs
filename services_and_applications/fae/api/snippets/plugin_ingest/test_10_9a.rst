A claim naming a plugin without dir\_rules is a refusal, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae PaintRock_UAS ingest --plan 'plans/fileplug.toml'; echo "exit=$?"
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/PaintRock_UAS: rule 1 names fae_las, which does not declare dir_rules, so it cannot be used on a directory.
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1
