Attempting to remove at index beyond array length should fail

.. code-block:: console

   $ fae_rm_attr 'fruits.txt' '.items[10]'
   Exit code: 1
   Invalid list index: attempt to remove index 10 from ['a', 'b'] which is of length 2
   Command failed with expected error
