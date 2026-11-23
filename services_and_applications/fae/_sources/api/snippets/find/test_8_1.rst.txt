Passing a directory path without -r flag results in directory being skipped

.. code-block:: console

   $ fae "subdir1" find 'category=="fruit"'
   (Expected: empty)
   Correctly returned empty
