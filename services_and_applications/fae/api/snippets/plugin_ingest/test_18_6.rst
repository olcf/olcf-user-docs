.. code-block:: console

   $ fae . -r ingest --plan plans/dd.toml --dry-run; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   Plan repo/plans/dd.toml, anchored at repo:
     pkgs/p1/cam0/f1.jpg  no plugin       no rule, no automatic match
     pkgs/p1/notes.txt    no plugin       no rule, no automatic match
     plans/all_csv.toml   no plugin       no rule, no automatic match
     plans/dd.toml        no plugin       no rule, no automatic match
     plans/packages.toml  no plugin       no rule, no automatic match
     site/x.csv           fae_csv         rule 1
     site/y_dd.csv        fae_essdive_dd  rule 2
   repo/site/x.csv  <-  fae_csv 1.0.0
     = source        "test-plugin"
     = temperature   "2"
   resulting document:
   {
       "source": "test-plugin",
       "temperature": "2"
   }
   repo/site/y_dd.csv  <-  fae_essdive_dd 0.1.0
     = pressure      "2"
     = source        "essdive-dd"
   resulting document:
   {
       "pressure": "2",
       "source": "essdive-dd"
   }
   4 unchanged. Nothing was written.
   Skipped, no plugin claims these extensions:
     .jpg             1 file
     .toml            3 files
     .txt             1 file
   exit=0
