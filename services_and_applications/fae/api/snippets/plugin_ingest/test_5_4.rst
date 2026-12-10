The output of ingest is the same whether the path was typed or piped

.. code-block:: console

   $ fae ./notes.txt ingest
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   Skipped, no plugin claims these extensions:
     .txt             1 file

.. code-block:: console

   $ printf './notes.txt\n' | fae - ingest
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   Skipped, no plugin claims these extensions:
     .txt             1 file
