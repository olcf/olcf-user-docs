An explicit unknown plugin must produce a concise diagnostic.

.. code-block:: console

   $ cd 'actions' && fae ./untracked.txt ingest --use definitely-not-installed; echo "exit=$?"
   ERROR --use 'definitely-not-installed': '-not-installed' is not a PEP 440 version specifier. Expected a plugin name, optionally followed by a PEP 440 version specifier such as fae_lammps~=1.4.
   exit=1
