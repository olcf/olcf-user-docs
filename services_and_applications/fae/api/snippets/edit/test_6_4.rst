fae - edit is a usage error, exit 2, and no editor is opened

.. code-block:: console

   $ printf 'a.txt\n' | EDITOR=plain-editor fae - edit 2>&1; echo "exit=$?"
   ERROR edit does not read paths from standard input (`-`); name the files: fae <path> edit
   exit=2
