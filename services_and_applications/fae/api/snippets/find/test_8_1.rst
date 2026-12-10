A directory path without -r is tested as an entry itself; the files inside it are not searched

.. code-block:: console

   $ fae "subdir1" find 'category=="fruit"'
