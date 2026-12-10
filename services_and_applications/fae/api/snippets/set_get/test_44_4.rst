Not just index 0

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae './*' get '.arr[1]'
   [
       {
           "arr.txt": 6
       }
   ]

.. code-block:: console

   $ fae './*' get '.arr[1]'; echo "exit=$?"
   [
       {
           "arr.txt": 6
       }
   ]
   exit=0
