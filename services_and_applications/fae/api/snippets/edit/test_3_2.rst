[1, 2, 3] parses and is still not metadata

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='list-editor' fae ./bad.txt edit; echo "exit=$?"
   ERROR bad.txt: the file must contain a single JSON object, got list
     Nothing was saved. Your edit is kept at scratch/fae-edit-bad.txt-XXXXXXXX.json
   exit=1
