All alpha project metadata accessible after directory deletion

.. code-block:: console

   $ fae "dir_persist_test" -r find 'project=="alpha"'
   dir_persist_test/project_a/README.md
   dir_persist_test/project_a/src/main.py
   dir_persist_test/project_a/src/utils.py
   dir_persist_test/project_a/docs/guide.md
