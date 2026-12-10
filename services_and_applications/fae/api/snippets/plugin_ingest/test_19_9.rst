fae . -r ingest runs the plugin on methane.nw as well

.. code-block:: console

   $ fae . -r ingest
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: warm fork.
   Files and Directories Ingested:
   - methane.nw using fae_nwchem plugin
   - water.nw using fae_nwchem plugin

.. code-block:: console

   $ fae methane.nw get nwchem.method.primary
   "scf"
