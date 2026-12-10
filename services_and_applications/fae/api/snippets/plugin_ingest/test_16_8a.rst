A with block for a plugin the rule does not run is a refusal, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae site -r ingest --plan 'plans/misplaced.toml'; echo "exit=$?"
   ERROR plans/misplaced.toml:6: rule 1: with.fae_las names a plugin the rule does not run; its plugins are: fae_args
   exit=1
