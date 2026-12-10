A single unmapped path is given an empty document and edited, without a traceback.

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae ./untracked.txt edit; echo "exit=$?"
   INFO actions/untracked.txt: no metadata yet; created an empty document
   exit=0
