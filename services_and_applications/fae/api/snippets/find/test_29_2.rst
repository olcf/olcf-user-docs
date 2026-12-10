A directory read from stdin is searched recursively with -r

.. code-block:: console

   $ printf 'subdir1\n' | fae - -r find 'category=="vegetable"'
   subdir1/nested/file5.txt
