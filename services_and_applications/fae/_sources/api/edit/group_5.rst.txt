.. _examples_edit_group_5:

edit While the Shard Count Grows
================================

A repository starts with one shard per store and doubles it on its own once
it fills, rewriting the shards while other users keep working. Here user A
adds files in bulk until every store has grown from 1 to 8 shards, while user
B edits documents the whole time.

DESIGN DECISIONS:

- Growth is online: nobody has to stop editing for it to happen
- The editor is handed the document as it is, even when its shard is
  splitting

- What the user saved is what is stored, however long the editor was open
  and whatever moved meanwhile

- A merged edit leaves no scratch file behind


.. _example_edit_test_5_1:

The repository started at one shard
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Seeded just under the first threshold, every store is still a single shard

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_1``.


.. _example_edit_test_5_2:

Every store grew to 8 shards
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

User A's bulk batches doubled each store three times while user B worked

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_2``.


.. _example_edit_test_5_3:

User B was working throughout the growth
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A waited after each batch for a B command begun during the growth, so B's commands ran across every split

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_3``.


.. _example_edit_test_5_4:

Every one of user A's bulk commands succeeded
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The command that trips the threshold pays for the split, and still exits 0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_4``.


.. _example_edit_test_5_5:

Every one of user B's commands succeeded
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No command of B's failed, crashed or read a wrong value while the shards moved

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_5``.


.. _example_edit_test_5_6:

Every entry is in the right shard, once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Each store's entries sit in the shard their key routes to, none twice, none orphaned, and no growth is left half done

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_6``.


.. _example_edit_test_5_7:

No staging files are left behind
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every write that staged a shard published or removed it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_7``.


.. _example_edit_test_5_8:

The seeded files kept their metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

All 900 files tagged before the growth still read seed=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_8``.


.. _example_edit_test_5_9:

The files that triggered the growth kept their metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

All 3300 files user A added read grown=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_9``.


.. _example_edit_test_5_10:

Each of B's files holds the last document B saved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No edit saved during the growth was lost or overtaken by an older one

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_10``.


.. _example_edit_test_5_11:

The editor was always handed the real document
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every document opened during the growth still carried the role key it had before

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_11``.


.. _example_edit_test_5_12:

No scratch file is left behind
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every edit merged, so none of its scratch files survived

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_12``.

