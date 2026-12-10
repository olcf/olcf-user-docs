Paths on standard input are ingested like typed ones

.. code-block:: console

   $ printf 'a.tlog\nb.tlog\n' | fae - ingest
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/a.tlog using fae_testplug plugin
   - repo/b.tlog using fae_testplug plugin

.. code-block:: console

   $ fae ./a.tlog get temperature
   "300"
