Complete workflow: read JSON file, modify, save to metadata

.. code-block:: console

   $ echo '{"version": 1, "status": "draft"}' > draft.json

.. code-block:: console

   $ cat draft.json | jq '.version = 2 | .status = "published"' | fae pipe_scenario1.txt set

.. code-block:: console

   $ fae pipe_scenario1.txt get version
   2
