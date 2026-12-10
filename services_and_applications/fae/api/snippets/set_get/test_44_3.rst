An indexed element is found through the cache, as it is without it

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae './*' get '.arr[0]'
   [
       {
           "arr.txt": 5
       }
   ]

.. code-block:: console

   $ fae './*' get '.arr[0]'; echo "exit=$?"
   [
       {
           "arr.txt": 5
       }
   ]
   exit=0
