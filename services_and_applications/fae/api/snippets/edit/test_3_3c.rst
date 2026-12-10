The error tells the user that --force applies the edit anyway

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='conflicting-editor' CONFLICT_FILE=raced.txt fae ./raced.txt edit 2>&1
   ERROR raced.txt: the document changed while you were editing, so nothing was saved.
     Your edit is kept at scratch/fae-edit-raced.txt-XXXXXXXX.json
     Re-run the edit, or pass --force to apply it anyway.
