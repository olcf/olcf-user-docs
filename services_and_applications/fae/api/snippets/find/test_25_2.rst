Same query using the quoted segment form for backward compatibility

.. code-block:: console

   $ fae *.txt *.json find 'variables."trainset/energy_per_atom".single_value==true'
   file1.txt
   file2.txt
