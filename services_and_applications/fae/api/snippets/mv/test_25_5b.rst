Link and remove the original together: a move

.. code-block:: console

   $ fae repo_a/h2.txt get; echo "exit=$?"
   exit=3

.. code-block:: console

   $ touch h3.txt; fae h3.txt set 'relinked="yes"'; ln h3.txt h4.txt; rm h3.txt
