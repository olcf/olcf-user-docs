Remove string element from array containing mixed types

.. code-block:: console

   $ fae fruits.txt set '.mixed=[1, "two", true, null]'

.. code-block:: console

   $ fae fruits.txt rm '.mixed[1]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "mixed": [
           1,
           true,
           null
       ]
   }
