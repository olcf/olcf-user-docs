Paths piped to a plan run without a traceback.

.. code-block:: console

   $ cd 'repo' && printf 'site/x.csv\n' | fae - ingest --plan plans/dd.toml; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   Up to date, nothing written: 1 file (fae_csv)
   exit=0
