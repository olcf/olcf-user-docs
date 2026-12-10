With -, stdin carries the paths, so set without metadata is refused

.. code-block:: console

   $ printf 'stdin/c.txt\n' | fae - set; echo "exit=$?"
   ERROR Metadata arguments are missing.
     With `-`, standard input supplies the paths, so give the metadata on the command line:
     fae - set KEY=VALUE
   exit=1
