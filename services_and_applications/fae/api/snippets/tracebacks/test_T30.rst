A disappearing directory during status must be reported without FileNotFoundError.

.. code-block:: console

   $ cd 'scan-race' && PYTHONPATH='scandir-injection' FAE_TEST_SCANDIR_TARGET='scan-race' fae status; echo "exit=$?"
   ERROR The repository directory disappeared while it was being scanned:
     scan-race
   Repository
       scan-race
   Sharing
       declared   private
       effective  you only           in sync
   Daemon Service Health (<host>)
       STOPPED
   exit=1
