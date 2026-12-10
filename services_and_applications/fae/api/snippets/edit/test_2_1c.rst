stderr carries a WARNING line naming untracked.txt

.. code-block:: console

   $ cd 'repo' && fae ./tracked1.txt ./untracked.txt ./tracked2.txt edit 2>&1
   WARNING untracked.txt: not tracked (no metadata to edit); skipping
