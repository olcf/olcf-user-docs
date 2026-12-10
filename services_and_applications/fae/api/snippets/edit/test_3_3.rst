Somebody else wrote the document while the editor was open

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='conflicting-editor' fae ./raced.txt edit; echo "exit=$?"
   ERROR raced.txt: the document changed while you were editing, so nothing was saved.
     Your edit is kept at scratch/fae-edit-raced.txt-XXXXXXXX.json
     Re-run the edit, or pass --force to apply it anyway.
   exit=1
