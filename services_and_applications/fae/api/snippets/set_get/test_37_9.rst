jq semantics: += is not add-to-set, duplicates are kept

.. code-block:: console

   $ fae "append.txt" set 'tags+=c'

.. code-block:: console

   $ fae "append.txt" get tags
   [
       "a",
       "b",
       "c",
       "c"
   ]
