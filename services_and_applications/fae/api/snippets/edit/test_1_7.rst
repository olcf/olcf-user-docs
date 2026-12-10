The outermost root has nowhere to go; naming it fails cleanly

.. code-block:: console

   $ cd 'repo' && fae . edit; echo "exit=$?"
   ERROR repo is a repository root; it has no metadata of its own.
   exit=1
