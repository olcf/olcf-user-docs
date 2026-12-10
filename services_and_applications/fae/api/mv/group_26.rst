.. _examples_mv_group_26:

Links
=====

What the daemon does with links in a watched repository. A symbolic link
carries no metadata, so moving or removing one moves or removes nothing; the
metadata stays with the real file. A hard link is a new name for a file: when
the original name is removed while the link's creation is still pending, the
metadata moves to the surviving name; after that window it stays with the
removed name, where fae status reports it.

DESIGN DECISIONS:

- A file is paired by identity, so a link's creation can be the far
  end of a move only once no other name for the file is left

- Finding a link made long before its original goes would need an
  inode-to-path index, which is out of scope: 26.4 records that behaviour


.. _example_mv_test_26_1a:

The target keeps its metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_a/t.txt get k
   1


.. _example_mv_test_26_1b:

The moved link has none
~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/s2.txt get; echo "exit=$?"
   ERROR repo_a/s2.txt is a symbolic link to t.txt; fae keeps no metadata on links. Name the file it points to instead: repo_a/t.txt
   fae mapping get: repo_a/s2.txt is not tracked in this repository. (exit=1)
   exit=1


.. _example_mv_test_26_2a:

The target's metadata arrives
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/u.txt get u
   1


.. _example_mv_test_26_2b:

The source path is clean
~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/u.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_26_2c:

The dangling link has none
~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/su.txt get; echo "exit=$?"
   ERROR repo_a/su.txt is a symbolic link to u.txt; fae keeps no metadata on links. Name the file it points to instead: repo_a/u.txt
   fae mapping get: repo_a/su.txt is not tracked in this repository. (exit=1)
   exit=1


.. _example_mv_test_26_3:

The surviving name carries it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_a/hv.txt get v
   1


.. _example_mv_test_26_4a:

The old link does not inherit it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/hw.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_26_5:

The directory's file keeps its metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_a/dd/z.txt get z
   1


.. _example_mv_test_26_7:

Daemon alive after link operations
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global

