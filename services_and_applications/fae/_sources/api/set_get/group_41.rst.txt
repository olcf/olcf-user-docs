.. _examples_set_get_group_41:

set and get While the Shard Count Grows
=======================================

A repository starts with one shard per store and doubles it on its own once
it fills, rewriting the shards while other users keep working. Here user A
adds files in bulk until every store has grown from 1 to 8 shards, while user
B sets and reads back metadata the whole time.

DESIGN DECISIONS:

- Growth is online: nobody has to stop working, or be told, for it to happen
- A command that runs while the shards move behaves exactly as it would
  have before: set lands, and get reads back what was just set

- A file's metadata never goes missing or comes back stale while it moves
  to its new shard

- When the growth ends every entry is in the shard its key routes to, once


.. _example_set_get_test_41_1:

The repository started at one shard
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Seeded just under the first threshold, every store is still a single shard

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_1``.


.. _example_set_get_test_41_2:

Every store grew to 8 shards
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

User A's bulk batches doubled each store three times while user B worked

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_2``.


.. _example_set_get_test_41_3:

User B was working throughout the growth
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A waited after each batch for a B command begun during the growth, so B's commands ran across every split

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_3``.


.. _example_set_get_test_41_4:

Every one of user A's bulk commands succeeded
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The command that trips the threshold pays for the split, and still exits 0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_4``.


.. _example_set_get_test_41_5:

Every one of user B's commands succeeded
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No command of B's failed, crashed or read a wrong value while the shards moved

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_5``.


.. _example_set_get_test_41_6:

Every entry is in the right shard, once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Each store's entries sit in the shard their key routes to, none twice, none orphaned, and no growth is left half done

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_6``.


.. _example_set_get_test_41_7:

No staging files are left behind
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every write that staged a shard published or removed it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_7``.


.. _example_set_get_test_41_8:

The seeded files kept their metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

All 900 files tagged before the growth still read seed=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_8``.


.. _example_set_get_test_41_9:

The files that triggered the growth kept their metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

All 3300 files user A added read grown=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_9``.


.. _example_set_get_test_41_10:

Each of B's files holds the last value B set
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No set made during the growth was lost or overtaken by an older one

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_10``.


.. _example_set_get_test_41_11:

B's sets merged into its files' documents
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Setting n did not drop the role key set before the growth

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_41_11``.

