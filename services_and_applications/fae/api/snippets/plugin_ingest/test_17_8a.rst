The README's worked plan dry-runs without a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/uas.toml' --dry-run; echo "exit=$?"
   7 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   Plan plans/uas.toml, anchored at repo:
     PaintRock_UAS                        fae_ess_uas     rule 4 (contains), claims the directory; dem=uav; geoid_grid=grids/g2018u0.tif
     PaintRock_UAS/1_CampaignSummary.csv  shadowed        rule 1 ignored, inside PaintRock_UAS
     PaintRock_UAS/3_FlightDetails.csv    shadowed        rule 1 ignored, inside PaintRock_UAS
     grids/g2018u0.tif                    no plugin       no rule, no automatic match
     runs/r7/in/a.cfg                     fae_cfg         automatic
     runs/r7/in/a.cfg                     fae_cfg         scope 1 rule 1, in runs/r7/, to runs/r7/out/a.dat
     runs/r7/out/a.dat                    target          scope 1 rule 1, from runs/r7/in/a.cfg
     runs/r7/out/b.dat                    no plugin       no rule, no automatic match
     runs/r7/run.info                     fae_info        automatic
     site1/._plots.csv                    skipped         rule 3
     site1/PaintRock_CSV_dd.csv           fae_essdive_dd  rule 2
     site1/other_dd.csv                   fae_essdive_dd  rule 2
     site1/plots.csv                      fae_csv         rule 1
   repo/PaintRock_UAS  <-  fae_ess_uas 0.1.0
     = inputs        {"geoid_grid": "repo/grids/g2018u0.tif"}
     = params        {"dem": "uav"}
   resulting document:
   {
       "inputs": {
           "geoid_grid": "repo/grids/g2018u0.tif"
       },
       "params": {
           "dem": "uav"
       }
   }
   repo/runs/r7/in/a.cfg  <-  fae_cfg 0.1.0
     = origin        "a_cfg"
   resulting document:
   {
       "origin": "a_cfg"
   }
   repo/runs/r7/out/a.dat  <-  fae_cfg 0.1.0
     = origin        "a_cfg"
   resulting document:
   {
       "origin": "a_cfg"
   }
   repo/runs/r7/run.info  <-  fae_info 0.1.0
     = run_id        "7"
     = source        "test-plugin"
   resulting document:
   {
       "run_id": "7",
       "source": "test-plugin"
   }
   repo/site1/PaintRock_CSV_dd.csv  <-  fae_essdive_dd 0.1.0
     = pressure      "2"
     = source        "test-plugin"
   resulting document:
   {
       "pressure": "2",
       "source": "test-plugin"
   }
   repo/site1/other_dd.csv  <-  fae_essdive_dd 0.1.0
     = pressure      "5"
     = source        "test-plugin"
   resulting document:
   {
       "pressure": "5",
       "source": "test-plugin"
   }
   repo/site1/plots.csv  <-  fae_csv 0.1.0
     = source        "test-plugin"
     = temperature   "1"
   resulting document:
   {
       "source": "test-plugin",
       "temperature": "1"
   }
   12 unchanged. Nothing was written.
   Skipped, no plugin claims these extensions:
     .dat             1 file
     .tif             1 file
   Skipped by the plan: 1 path (rule 3)
   exit=0
