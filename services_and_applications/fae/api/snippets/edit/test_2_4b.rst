stderr says child is not tracked, not that it is a repository root

.. code-block:: console

   $ cd 'repo' && fae ./tracked1.txt ./child edit 2>&1
   WARNING child: not tracked (no metadata to edit); skipping
