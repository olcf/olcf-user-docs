A plugin with dir\_rules may be named with --use on a directory; no traceback either way.

.. code-block:: console

   $ cd 'repo' && fae surveys/PR ingest --use fae_dataset; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   Up to date, nothing written: 1 file (fae_dataset)
   exit=0
