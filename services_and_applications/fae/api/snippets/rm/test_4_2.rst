Remove false value from array of booleans

.. code-block:: console

   $ fae fruits.txt set '.flags=[true, false, true]'

.. code-block:: console

   $ fae fruits.txt rm '.flags[1]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "flags": [
           true,
           true
       ]
   }
