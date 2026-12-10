nums has three elements; nums[10] is absent

.. code-block:: console

   $ fae "exit_codes.txt" set 'nums=[1,2,3]'

.. code-block:: console

   $ fae "exit_codes.txt" get 'nums[10]'; echo "exit=$?"
   exit=3
