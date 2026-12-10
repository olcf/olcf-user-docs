.. _examples_mv_group_24:

Moves While the Shard Count Grows
=================================

A repository starts with one shard per store and doubles it on its own once
it fills, rewriting the shards while other users keep working. Here user A
adds files in bulk until every store has grown from 1 to 8 shards, while user
B renames tagged files with plain mv the whole time and the daemon follows
each move.

DESIGN DECISIONS:

- Growth is online: nobody has to stop moving files for it to happen
- A move that lands while the shards move is followed like any other: the
  metadata is found at the new name, and the old name is no longer tracked

- A renamed path usually routes to a different shard than the old one, so
  the move rewrites two shards; neither may lose the entry or keep it twice

- The metadata that follows a file is that file's, never a neighbour's


.. _example_mv_test_24_11:

Daemon alive after moves during shard growth
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global

