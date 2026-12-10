Removing the only element from an array should leave an empty array

.. code-block:: console

   $ fae fruits.txt set '.single=["only"]'

.. code-block:: console

   $ fae fruits.txt rm '.single[0]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "single": []
   }
