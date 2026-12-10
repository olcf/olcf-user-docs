An editor that writes a document leaves it as the file's metadata

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='write-editor' fae ./other.txt edit
   INFO other.txt: no metadata yet; created an empty document
