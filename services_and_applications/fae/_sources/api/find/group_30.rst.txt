.. _examples_find_group_30:

find While the Shard Count Grows
================================

A repository starts with one shard per store and doubles it on its own once
it fills, rewriting the shards while other users keep working. Here user A
adds files in bulk until every store has grown from 1 to 8 shards, while user
B searches the repository the whole time.

DESIGN DECISIONS:

- Growth is online: nobody has to stop searching for it to happen
- A search that runs while the shards move finds every match, exactly once:
  a file mid-move is neither missed nor reported twice

- A search during a growth is complete, not partial: it exits 0 and warns
  about nothing

- The find cache built before the growth does not answer for the layout
  after it


.. _example_find_test_30_1:

The repository started at one shard
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Seeded just under the first threshold, every store is still a single shard

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_1``.


.. _example_find_test_30_2:

Every store grew to 8 shards
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

User A's bulk batches doubled each store three times while user B worked

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_2``.


.. _example_find_test_30_3:

User B was working throughout the growth
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A waited after each batch for a B command begun during the growth, so B's commands ran across every split

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_3``.


.. _example_find_test_30_4:

Every one of user A's bulk commands succeeded
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The command that trips the threshold pays for the split, and still exits 0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_4``.


.. _example_find_test_30_5:

Every one of user B's commands succeeded
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No command of B's failed, crashed or read a wrong value while the shards moved

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_5``.


.. _example_find_test_30_6:

Every entry is in the right shard, once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Each store's entries sit in the shard their key routes to, none twice, none orphaned, and no growth is left half done

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_6``.


.. _example_find_test_30_7:

No staging files are left behind
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every write that staged a shard published or removed it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_7``.


.. _example_find_test_30_8:

The seeded files kept their metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

All 900 files tagged before the growth still read seed=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_8``.


.. _example_find_test_30_9:

The files that triggered the growth kept their metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

All 3300 files user A added read grown=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_9``.


.. _example_find_test_30_10:

find sees every file added during the growth
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A search after the growth finds all 3300 files user A added

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_10``.


.. _example_find_test_30_11:

One search across every shard finds every file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

An or-query touching all three groups of files finds each one once

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_30_11``.

