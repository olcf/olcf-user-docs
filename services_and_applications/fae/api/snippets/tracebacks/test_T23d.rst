A nested repository root is edited as an entry in its parent.

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae ./child edit; echo "exit=$?"
   INFO actions/child: no metadata yet; created an empty document
   exit=0
