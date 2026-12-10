.. code-block:: console

   $ fae site/x.csv ingest --plan plans/dd.toml --use fae_csv; echo "exit=$?"
   ERROR --plan cannot be combined with --use: the plan says which plugin runs where.
   exit=1
