tags+=c adds c to the end

.. code-block:: console

   $ fae "append.txt" set 'tags+=c'

.. code-block:: console

   $ fae "append.txt" get tags
   [
       "a",
       "b",
       "c"
   ]
