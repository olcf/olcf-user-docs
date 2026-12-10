.. _examples_mv_group_28:

fae status --rehash
===================

Tests --rehash, which hashes every tracked file again and updates the
records of those whose contents changed while no daemon was watching.

DESIGN DECISIONS:

- fae status --rehash adds a Hashes section: how many tracked files were
  rehashed, and how many records that updated

- A second run finds nothing more to update
- --rehash needs a full scan and changes the repository, so it cannot be
  combined with --no-scan (a usage error, exit 2)

The layout: a.txt and b.txt, both with metadata; a.txt is then changed.


.. _example_mv_test_28_1:

--rehash updates the record of a file that changed
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

a.txt changed while no daemon was running; --rehash hashes both tracked files and updates one record

**Command:**

.. code-block:: console

   $ echo one > a.txt

**Command:**

.. code-block:: console

   $ echo two > b.txt

**Set metadata:**

.. code-block:: console

   $ fae a.txt set 'k=1'

**Set metadata:**

.. code-block:: console

   $ fae b.txt set 'k=2'

**Command:**

.. code-block:: console

   $ echo changed > a.txt

**Command:**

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

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_28_1``.


.. _example_mv_test_28_2:

A second --rehash updates nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Every record is up to date now

**Command:**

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
       2 tracked files rehashed, 0 records updated
   Cache
       absent — run `fae cache build` to create it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_28_2``.


.. _example_mv_test_28_3:

--rehash cannot be combined with --no-scan
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

--rehash needs the full scan --no-scan skips: a usage error, exit 2

**Command:**

.. code-block:: console

   $ fae status --rehash --no-scan 2>&1; echo "exit=$?"
   ERROR --rehash cannot be combined with --no-scan: it hashes every tracked file and updates their records, which needs a full scan and changes the repository.
   exit=2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_28_3``.

