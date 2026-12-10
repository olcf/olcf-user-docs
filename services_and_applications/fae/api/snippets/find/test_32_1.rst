top.txt is in the current directory and is found; books/a.txt is one level down and is not

.. code-block:: console

   $ fae top.txt set 'k=1'

.. code-block:: console

   $ fae books/a.txt set 'k=1'

.. code-block:: console

   $ fae . find 'k'
   top.txt
