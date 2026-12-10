A record naming a path outside the directory must be refused without a traceback.

.. code-block:: console

   $ cd 'repo' && fae esc ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/esc/../outside.txt: is outside the directory (record 4 from fae_subtree)
   Up to date, nothing written: 3 files (fae_subtree)
   exit=0
