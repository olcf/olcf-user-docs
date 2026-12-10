FAE\_CONCURRENCY=1 must still run a parallel plugin, with FAE\_PLUGIN\_WORKERS=1.

.. code-block:: console

   $ cd 'repo' && FAE_CONCURRENCY=1 fae pkgB ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot; 1 dataset run alone with FAE_PLUGIN_WORKERS=1.
   Files and Directories Ingested:
   - repo/pkgB using fae_parallel plugin
   exit=0
