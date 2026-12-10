.. _examples_completion_group_3:

Keys stay in their own repository
=================================

THE INVARIANT: a key path is recorded only in the repository that owns the
file it came from.

This is a disclosure rule, not a tidiness one. Metadata lands in the closest
.fae, so writing to a file inside a child puts the document in the child,
and the KEY NAMES are filed in the repository the metadata was written to,
never the one the shell is in.

.fae/fae-cache.keys carries the repository's policy mode: 0660 under a 2770
parent. A child's key names filed in the parent would let every member of
the parent's group read the vocabulary of a child they are not permitted to
know exists, while the manifest refuses to name it. fae once did exactly
that: the key cache was opened from the repository containing the working
directory, so a child's key names were filed in the parent.

Each assertion has a positive control. 'The key is not in the parent's
cache' would pass just as happily against a cache file that was empty or
missing, which is why the parent's own key is checked in the same breath.


.. _example_completion_test_3_0:

The write actually landed (guard)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Writing to a child from the parent puts the document in the child

**Set metadata:**

.. code-block:: console

   $ fae ./private_child/secret_file.txt set 'classified.codename="raven"'

**Get metadata:**

.. code-block:: console

   $ fae ./private_child/secret_file.txt get classified.codename
   "raven"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_0``.


.. _example_completion_test_3_4:

A recorded child keeps its own keys
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A child the parent may name is still its own repository

**Set metadata:**

.. code-block:: console

   $ fae ./open_child/child_file.txt set 'shipping.carrier="post"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_4``.


.. _example_completion_test_3_6:

A key set inside the child stays there
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Running from inside a child must not push its vocabulary upward

**Set metadata:**

.. code-block:: console

   $ fae ./secret_file.txt set 'operation.name="thunder"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_6``.

