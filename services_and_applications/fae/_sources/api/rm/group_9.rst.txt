.. _examples_rm_group_9:

rm While the Shard Count Grows
==============================

A repository starts with one shard per store and doubles it on its own once
it fills, rewriting the shards while other users keep working. Here user A
adds files in bulk until every store has grown from 1 to 8 shards, while user
B removes metadata the whole time -- a key at a time, and whole documents,
which also takes the file out of the mapping -- and puts it back.

DESIGN DECISIONS:

- Growth is online: nobody has to stop working for it to happen
- A removal that runs while the shards move removes exactly what it names:
  the key is gone, its sibling keys are not

- Removing a file's last metadata untracks it, and tracking it again gives
  it a home in the layout as it is now, mid-growth or not

- A removed entry does not come back when its shard is split


.. _example_rm_test_9_1:

The repository started at one shard
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Seeded just under the first threshold, every store is still a single shard

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_1``.


.. _example_rm_test_9_2:

Every store grew to 8 shards
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

User A's bulk batches doubled each store three times while user B worked

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_2``.


.. _example_rm_test_9_3:

User B was working throughout the growth
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A waited after each batch for a B command begun during the growth, so B's commands ran across every split

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_3``.


.. _example_rm_test_9_4:

Every one of user A's bulk commands succeeded
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The command that trips the threshold pays for the split, and still exits 0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_4``.


.. _example_rm_test_9_5:

Every one of user B's commands succeeded
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No command of B's failed, crashed or read a wrong value while the shards moved

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_5``.


.. _example_rm_test_9_6:

Every entry is in the right shard, once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Each store's entries sit in the shard their key routes to, none twice, none orphaned, and no growth is left half done

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_6``.


.. _example_rm_test_9_7:

No staging files are left behind
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every write that staged a shard published or removed it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_7``.


.. _example_rm_test_9_8:

The seeded files kept their metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

All 900 files tagged before the growth still read seed=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_8``.


.. _example_rm_test_9_9:

The files that triggered the growth kept their metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

All 3300 files user A added read grown=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_9``.


.. _example_rm_test_9_10:

No removed key came back, and none went missing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Each of B's files ends with the drop value B set after its last removal

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_10``.


.. _example_rm_test_9_11:

Every file B worked on is tracked with its role
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Whole-document removals untracked files mid-growth, and putting them back tracked them again

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_9_11``.

