Nothing to do: a warning on stderr and exit 0

.. code-block:: console

   $ printf '' | fae - set k=v; echo "exit=$?"
   WARNING no paths on standard input; nothing to do
   exit=0
