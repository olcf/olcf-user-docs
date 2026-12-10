After its last key is removed, the repository no longer maps the file to a uuid

.. code-block:: console

   $ fae mapping get last.txt 2>&1; echo "exit=$?"
   last.txt is not tracked in this repository.
   exit=1
