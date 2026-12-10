tags[6]=q leaves nulls where nothing was said

.. code-block:: console

   $ fae "lists.txt" set 'tags[6]=q'

.. code-block:: console

   $ fae "lists.txt" get tags
   [
       "a",
       "x",
       "c",
       "z",
       null,
       null,
       "q"
   ]
