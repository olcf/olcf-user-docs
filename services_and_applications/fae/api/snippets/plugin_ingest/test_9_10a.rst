A plan file that does not exist is a refusal, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/missing.toml'; echo "exit=$?"
   ERROR plans/missing.toml: cannot be read: No such file or directory
   exit=1
