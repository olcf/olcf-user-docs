Ingest must reject an outside target without leaking IngestException.

.. code-block:: console

   $ cd 'actions' && fae 'outside/outside.txt' ingest --use working; echo "exit=$?"
   ERROR Ingest failure, File is not in a fae repo outside/outside.txt
   exit=1
