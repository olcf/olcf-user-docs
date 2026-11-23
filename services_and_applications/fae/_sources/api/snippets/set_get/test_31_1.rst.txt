Complete workflow: read JSON file, modify, save to metadata

.. code-block:: console

   $ cat file.json | jq 'modify' | fae set
   Workflow completed successfully
