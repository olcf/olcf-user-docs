A key that exists prints its value and exits 0

.. code-block:: console

   $ fae "exit_codes.txt" set 'exists="yes"'

.. code-block:: console

   $ fae "exit_codes.txt" get exists; echo "exit=$?"
   "yes"
   exit=0
