Nested parentheses: ((red AND large) OR (blue AND small))

.. code-block:: console

   $ fae precedence_test_dir/*.txt find '((color=="red" and size=="large") or (color=="blue" and size=="small"))'
   precedence_test_dir/item1.txt
   precedence_test_dir/item4.txt
