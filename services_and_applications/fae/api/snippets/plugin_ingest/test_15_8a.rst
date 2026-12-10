A refused parameter is a sentence, never a traceback.

.. code-block:: console

   $ cd 'repo' && fae a.arg ingest --use fae_args --param dem=foo --input geoid_grid=grids/g.tif; echo "exit=$?"
   ERROR fae_args: parameter dem: 'foo' is not one of ['uav', '3dep'].
   exit=1
