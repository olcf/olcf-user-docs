Refusing an edit is an error, not a crash

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='garbage-editor' fae ./bad.txt edit 2>&1
   ERROR bad.txt: the file is not valid JSON: Expecting value: line 2 column 1 (char 14)
     Nothing was saved. Your edit is kept at scratch/fae-edit-bad.txt-XXXXXXXX.json
