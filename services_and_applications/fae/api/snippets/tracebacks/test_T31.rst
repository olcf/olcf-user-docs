An editor launch failure must be translated from OSError.

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR='bad-editor' fae ./tracked.txt edit; echo "exit=$?"
   ERROR The editor could not be started: bad-editor
     [Errno 8] Exec format error: 'bad-editor'
     fae takes the editor from $FAE_REPO_EDITOR, $VISUAL or
     $EDITOR. No metadata was changed.
   exit=1
