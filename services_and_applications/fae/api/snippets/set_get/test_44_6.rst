Control: the [] form the cache stores is found

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae './*' get '.items[].name'
   [
       {
           "arr.txt": [
               "a",
               "b"
           ]
       }
   ]

.. code-block:: console

   $ fae './*' get '.items[].name'; echo "exit=$?"
   [
       {
           "arr.txt": [
               "a",
               "b"
           ]
       }
   ]
   exit=0
