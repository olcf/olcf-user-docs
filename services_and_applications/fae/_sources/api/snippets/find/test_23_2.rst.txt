Use parentheses to group AND: red OR (blue AND small)

.. code-block:: console

   $ fae precedence_test_dir/*.txt find 'color=="red" or (color=="blue" and size=="small")'
   precedence_test_dir/item1.txt
   precedence_test_dir/item3.txt
   precedence_test_dir/item4.txt
