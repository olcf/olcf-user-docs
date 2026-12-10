Use parentheses to group OR: (red OR blue) AND large

.. code-block:: console

   $ fae precedence_test_dir/*.txt find '(color=="red" or color=="blue") and size=="large"'
   precedence_test_dir/item1.txt
   precedence_test_dir/item2.txt
