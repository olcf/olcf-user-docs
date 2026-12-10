get returns the user's metadata when only the FAE record is missing, without a traceback.

.. code-block:: console

   $ cd 'case-missing-fae-metadata' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt get | grep -q '"foo": 1'; echo "exit=$?"
   exit=0
