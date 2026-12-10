nums[1:3] on [1,2,3,4,5] returns [2,3] (end is exclusive)

.. code-block:: console

   $ fae "slices.txt" set 'nums=[1,2,3,4,5]'

.. code-block:: console

   $ fae "slices.txt" get 'nums[1:3]'
   [
       2,
       3
   ]
