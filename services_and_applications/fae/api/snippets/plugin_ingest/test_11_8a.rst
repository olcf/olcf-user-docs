A scope directory a rule claims is an error, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/claimed_scope.toml'; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/Surveys/PR: scope 1 and rule 1 both apply to this directory, and a scope cannot be claimed: every rule inside it would be shadowed.
   INFO .las is claimed by fae_las and fae_lidar; chose fae_las (first by name). Name one explicitly with --use.
   Up to date, nothing written: 2 files (fae_las)
   exit=0
