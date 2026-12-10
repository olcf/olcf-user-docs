Find files where a '/'-containing key equals true, path segment unquoted

.. code-block:: console

   $ fae *.txt *.json find 'variables.trainset/energy_per_atom.single_value==true'
   file1.txt
   file2.txt
