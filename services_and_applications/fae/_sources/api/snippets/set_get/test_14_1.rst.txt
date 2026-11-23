Preserve spaces in string values

.. code-block:: console

   $ fae "whitespace.txt" set 'padded="  spaces  "'

.. code-block:: console

   $ fae "whitespace.txt" get "padded"
   "  spaces  "
