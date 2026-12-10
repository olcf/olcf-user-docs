.. code-block:: console

   $ fae repo_a/su.txt get; echo "exit=$?"
   ERROR repo_a/su.txt is a symbolic link to u.txt; fae keeps no metadata on links. Name the file it points to instead: repo_a/u.txt
   fae mapping get: repo_a/su.txt is not tracked in this repository. (exit=1)
   exit=1
