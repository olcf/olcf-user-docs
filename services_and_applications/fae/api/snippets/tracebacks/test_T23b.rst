Among several paths an unmapped one is skipped with a warning, not a traceback.

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae ./tracked.txt ./untracked3.txt edit; echo "exit=$?"
   WARNING actions/untracked3.txt: not tracked (no metadata to edit); skipping
   exit=0
