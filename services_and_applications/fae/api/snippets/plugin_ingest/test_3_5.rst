Naming a plugin that is not installed must be refused without a traceback.

.. code-block:: console

   $ cd 'repo' && fae ./sample.tlog ingest --use fae-does-not-exist; echo "exit=$?"
   ERROR --use 'fae-does-not-exist': '-does-not-exist' is not a PEP 440 version specifier. Expected a plugin name, optionally followed by a PEP 440 version specifier such as fae_lammps~=1.4.
   exit=1
