exists is a string, so exists.deeper is absent

.. code-block:: console

   $ fae "exit_codes.txt" get exists.deeper; echo "exit=$?"
   exit=3
