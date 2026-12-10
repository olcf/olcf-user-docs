Several unmapped paths and nothing else is a clean refusal.

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae ./u1.txt ./u2.txt edit; echo "exit=$?"
   WARNING actions/u1.txt: not tracked (no metadata to edit); skipping
   WARNING actions/u2.txt: not tracked (no metadata to edit); skipping
   ERROR Nothing to edit: none of the given paths has metadata.
   exit=1
