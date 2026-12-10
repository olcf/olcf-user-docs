A damaged mapping manifest must be refused like a damaged mapping shard, not leak JSONDecodeError.

.. code-block:: console

   $ cd 'mapping-manifest' && fae ./input.txt get; echo "exit=$?"
   ERROR This repository's file index could not be read.
     Corrupt file encountered: mapping-manifest/.fae/mapping/manifest.json
     Your metadata documents are unaffected; it is the index
     that maps paths to them which is damaged. Run `fae status`
     to see what the repository still knows about.
       malformed JSON at line 1, column 17: Expecting value
           1 | {"shard_count":
             |               ^
       likely in: shard_count
   exit=1
