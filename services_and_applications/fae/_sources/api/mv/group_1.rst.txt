.. _examples_mv_group_1:

Basic File Move Between Repos
=============================

Tests the fundamental daemon capability: detecting when a file with fae metadata
is moved from one repository to another and automatically transferring the
metadata to the destination repository's .fae folder.

DESIGN DECISIONS:

- The daemon watches registered repositories (watchdog: inotify on Linux) and
  pairs the delete and the create of a moved file - by identity (device, inode
  and birth time), falling back to content hash - then writes the metadata to
  the destination and removes it from the source

- Metadata is MOVED, not copied - the source repo should have no trace after
- Round-trip moves (A->B->A) must preserve metadata integrity
- The daemon must handle moves in both directions between any pair of repos

This is the core value proposition of the daemon: seamless metadata portability
across repository boundaries without manual intervention.


.. _example_mv_test_1_1:

Simple file move with metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Move a file with metadata from repo A to repo B

**Command:**

.. code-block:: console

   $ touch repo_a/file1.txt

**Set metadata:**

.. code-block:: console

   $ fae file1.txt set 'name="test_file"'

**Set metadata:**

.. code-block:: console

   $ fae file1.txt set 'value=42'


.. _example_mv_test_1_1a:

Metadata exists in source repo
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1.1a Metadata exists in source repo

**Command:**

.. code-block:: console

   $ fae repo_a/file1.txt get
   {
       "name": "test_file",
       "value": 42
   }

**Command:**

.. code-block:: console

   $ mv repo_a/file1.txt repo_b/file1.txt


.. _example_mv_test_1_1b:

Metadata exists in destination repo
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1.1b Metadata exists in destination repo

**Command:**

.. code-block:: console

   $ fae repo_b/file1.txt get
   {
       "name": "test_file",
       "value": 42
   }


.. _example_mv_test_1_1c:

Metadata value preserved (name)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1.1c Metadata value preserved (name)

**Get metadata:**

.. code-block:: console

   $ fae repo_b/file1.txt get name
   "test_file"


.. _example_mv_test_1_1d:

Metadata value preserved (value)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1.1d Metadata value preserved (value)

**Get metadata:**

.. code-block:: console

   $ fae repo_b/file1.txt get value
   42

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_1d``.


.. _example_mv_test_1_2:

Metadata removed from source location
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1.2 Metadata removed from source location

**Command:**

.. code-block:: console

   $ fae repo_a/file1.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_1_3a:

Metadata moves back to original repo
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1.3a Metadata moves back to original repo

**Command:**

.. code-block:: console

   $ fae repo_a/file1.txt get
   {
       "name": "test_file",
       "value": 42
   }


.. _example_mv_test_1_3b:

Metadata still intact after round-trip
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1.3b Metadata still intact after round-trip

**Get metadata:**

.. code-block:: console

   $ fae repo_a/file1.txt get name
   "test_file"


.. _example_mv_test_1_3c:

Metadata removed from REPO\_B after round-trip
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1.3c Metadata removed from REPO\_B after round-trip

**Command:**

.. code-block:: console

   $ fae repo_b/file1.txt get; echo "exit=$?"
   exit=3

