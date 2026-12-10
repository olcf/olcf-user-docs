.. code-block:: console

   $ fae repo_a/s2.txt get; echo "exit=$?"
   ERROR repo_a/s2.txt is a symbolic link to t.txt; fae keeps no metadata on links. Name the file it points to instead: repo_a/t.txt
   fae mapping get: repo_a/s2.txt is not tracked in this repository. (exit=1)
   exit=1
