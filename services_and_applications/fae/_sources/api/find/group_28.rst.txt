.. _examples_find_group_28:

A Damaged Metadata Shard Is Named
=================================

Metadata for many files is stored together in one shard, so one stray word
makes every file in it unreadable. find does not stop -- the results it can
give are correct -- but it must say which file on disk is damaged and where,
not only how many files it skipped.

The fixture is a.txt, b.txt and c.txt sharing one shard, with a stray word
typed into b.txt's entry.

DESIGN DECISIONS:

- find keeps searching and exits 65 (partial results), as before.
- It names the damaged shard ONCE, as an ERROR with the position, before the
  warning that counts the skipped files -- not once per document in it.


.. _example_find_test_28_1:

find reports partial results
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

find keeps searching past a damaged shard and exits 65 (partial results)

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_28_1``.


.. _example_find_test_28_2:

find names the damaged shard once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

One ERROR for the one damaged file, naming it and the position -- not one per document in it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_28_2``.


.. _example_find_test_28_3:

the skipped count still follows
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The warning counting skipped files is unchanged

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_28_3``.

