Pipe a JSON file into set with cat, setting several keys at once

.. code-block:: console

   $ echo '{"batch": true, "items": ["one", "two", "three"], "count": 3}' > batch.json

.. code-block:: console

   $ cat batch.json | fae pipe_batch.txt set

.. code-block:: console

   $ fae pipe_batch.txt get count
   3
