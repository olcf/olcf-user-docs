Find all source files across project directories

.. code-block:: console

   $ fae "dir_persist_test" -r find 'type=="source"'
   dir_persist_test/project_a/src/main.py
   dir_persist_test/project_a/src/utils.py
   dir_persist_test/project_b/src/app.js
