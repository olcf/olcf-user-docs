Export metadata to backup file

.. code-block:: console

   $ fae pipe_backup_src.txt set '{"important": "data", "backup": true}'

.. code-block:: console

   $ fae pipe_backup_src.txt get > backup.json

.. code-block:: console

   $ cat backup.json
   {
       "important": "data",
       "backup": true
   }
