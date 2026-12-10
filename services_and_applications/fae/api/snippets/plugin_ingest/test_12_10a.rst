Several sources adding to one target are an error, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/several.toml'; echo "exit=$?"
   8 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   ERROR C/all.txt: rule 1: 3 sources add to it (A/foo_1.txt, A/foo_2.txt, A/foo_3.txt); say many = true to merge them.
   Files and Directories Ingested:
   - repo/B/bam_1.txt using fae_text plugin
   - repo/B/bam_2.txt using fae_text plugin
   Up to date, nothing written: 6 files (fae_text)
   exit=0
