All metadata persists after removing middle of tree

.. code-block:: console

   $ fae "deep_nest_test" -r find 'depth>=0'
   deep_nest_test/root.txt
   deep_nest_test/a/level1.txt
   deep_nest_test/a/b/level2.txt
   deep_nest_test/a/b/c/level3.txt
   deep_nest_test/a/b/c/d/level4.txt
   deep_nest_test/a/b/c/d/e/level5.txt
