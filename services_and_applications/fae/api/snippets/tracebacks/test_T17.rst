Status must validate mapping shape before attempting dictionary operations.

.. code-block:: console

   $ cd 'mapping-shape' && fae status; echo "exit=$?"
   ERROR mapping-shape/.fae/mapping/0000.json: the file index is a JSON str, expected an object mapping paths to ids
   Repository
       mapping-shape
   Sharing
       declared   private
       effective  you only           in sync
   Daemon Service Health (<host>)
       STOPPED
   exit=1
