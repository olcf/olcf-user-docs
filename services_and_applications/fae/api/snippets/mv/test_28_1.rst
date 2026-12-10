a.txt changed while no daemon was running; --rehash hashes both tracked files and updates one record

.. code-block:: console

   $ echo one > a.txt

.. code-block:: console

   $ echo two > b.txt

.. code-block:: console

   $ fae a.txt set 'k=1'

.. code-block:: console

   $ fae b.txt set 'k=2'

.. code-block:: console

   $ echo changed > a.txt

.. code-block:: console

   $ fae status --rehash
   Repository
       rehash_test
   Sharing
       declared   private
       effective  you only           in sync
   Daemon Service Health (<host>)
       STOPPED
   Metadata
       2 tracked, 2 present
   Hashes
       2 tracked files rehashed, 1 record updated
   Cache
       absent — run `fae cache build` to create it
