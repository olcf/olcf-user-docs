Several sources without many are an error, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae A/run9 B/run9 -r ingest --plan 'plans/one.toml'; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   ERROR B/run9/summary.txt: rule 1: 2 sources add to it (A/run9/foo_a.txt, A/run9/foo_b.txt); say many = true to merge them.
   Up to date, nothing written: 2 files (fae_text)
   exit=0
