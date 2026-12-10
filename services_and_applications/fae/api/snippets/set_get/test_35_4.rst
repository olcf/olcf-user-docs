config exists but config.nope does not

.. code-block:: console

   $ fae "exit_codes.txt" set 'config.debug=true'

.. code-block:: console

   $ fae "exit_codes.txt" get config.nope; echo "exit=$?"
   exit=3
