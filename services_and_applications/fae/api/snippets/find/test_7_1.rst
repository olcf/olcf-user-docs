Shell glob \*.txt expands to only .txt files before fae receives arguments

.. code-block:: console

   $ fae *.txt find 'category=="fruit"'
   file1.txt
   file2.txt
