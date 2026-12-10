A dependency fae imports only when a command needs it (jq, for get) must be reported as missing, never dumped as an import traceback.

.. code-block:: console

   $ cd 'import-block' && PYTHONPATH='import-block' fae input.txt get kind; echo "exit=$?"
   ERROR fae cannot run: a module it needs is missing (No module named jq (injected)).
     Reinstall fae into this Python environment.
   exit=1
