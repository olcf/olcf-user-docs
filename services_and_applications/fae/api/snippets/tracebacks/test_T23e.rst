The outermost root has nowhere to go; naming it is a clean refusal.

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae . edit; echo "exit=$?"
   ERROR actions is a repository root; it has no metadata of its own.
   exit=1
