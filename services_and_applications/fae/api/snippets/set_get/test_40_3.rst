Only the line ending is removed; the space is part of the name

.. code-block:: console

   $ printf 'stdin/a b.txt\n' | fae - get status
   "failed"
