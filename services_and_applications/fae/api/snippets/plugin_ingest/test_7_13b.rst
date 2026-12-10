A subtree plugin printing one object must be refused without a traceback.

.. code-block:: console

   $ cd 'repo' && fae obj ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/obj: line 1 is not a record (record 1 from fae_subtree)
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1
