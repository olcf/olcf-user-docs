An editor that saved broken JSON must not have it land

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='garbage-editor' fae ./bad.txt edit; echo "exit=$?"
   ERROR bad.txt: the file is not valid JSON: Expecting value: line 2 column 1 (char 14)
     Nothing was saved. Your edit is kept at scratch/fae-edit-bad.txt-XXXXXXXX.json
   exit=1
