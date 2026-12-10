Writing to a child from the parent puts the document in the child

.. code-block:: console

   $ fae ./private_child/secret_file.txt set 'classified.codename="raven"'

.. code-block:: console

   $ fae ./private_child/secret_file.txt get classified.codename
   "raven"
