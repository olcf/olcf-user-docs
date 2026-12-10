.. _examples_mv_group_25:

Moves Behind a Backlog
======================

A move is paired by the identity of the file, not by the order the daemon
happened to see its events. Here the daemon is first given a backlog -- a
scratch repository of 150 tagged files is deleted in one burst, so the daemon
is still working through its events -- and then, with no pause, the ordinary
moves of group 1 are made. Each must still be followed, an unrelated file
that reuses a name (or an inode) must receive no metadata, and the daemon
must log no failure.

DESIGN DECISIONS:

- Identity is device + inode + birth time, checked on both the delete and the
  create side and never against the event's own path

- Windows are measured from when an event arrived, not when it was processed
- A move that fails is re-queued, never dropped
- Events for a repository that no longer exists are discarded, not raised


.. _example_mv_test_25_1:

Cross-repository move behind the backlog
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With the daemon still working through the burst, a file is tagged and moved to another repository

**Set metadata:**

.. code-block:: console

   $ fae - set 'bulk=1' < 150 paths

**Remove metadata:**

.. code-block:: console

   $ for i in 1..1500: touch burst/b$i.txt; rm -rf scratch

**Set metadata:**

.. code-block:: console

   $ touch file1.txt; fae file1.txt set 'name="test_file"'; fae file1.txt set 'value=42'

**Command:**

.. code-block:: console

   $ mv repo_a/file1.txt repo_b/file1.txt


.. _example_mv_test_25_1a:

Metadata exists in destination repo
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_b/file1.txt get
   {
       "name": "test_file",
       "value": 42
   }


.. _example_mv_test_25_1b:

Metadata value preserved (name)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/file1.txt get name
   "test_file"


.. _example_mv_test_25_1c:

Metadata value preserved (value)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_b/file1.txt get value
   42


.. _example_mv_test_25_1d:

Metadata removed from source location
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/file1.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_25_2:

Rename behind the backlog
~~~~~~~~~~~~~~~~~~~~~~~~~

A tagged file renamed inside its repository keeps its metadata at the new name only

**Set metadata:**

.. code-block:: console

   $ touch orig.txt; fae orig.txt set 'kind="renamed"'; mv orig.txt renamed.txt


.. _example_mv_test_25_2a:

Metadata follows the rename
~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_a/renamed.txt get kind
   "renamed"


.. _example_mv_test_25_2b:

The old name is no longer tracked
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/orig.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_25_3:

The unrelated file received no metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_b/x.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_25_4:

A file recreated at the same path keeps the path's metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Deleting a tagged file and recreating the path -- what an editor's save-by-replace does -- leaves the metadata with the path, and is never followed as a move of the path onto itself

**Set metadata:**

.. code-block:: console

   $ touch r.txt; fae r.txt set 'kept="yes"'; rm r.txt; touch r.txt


.. _example_mv_test_25_4a:

The path keeps its metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_a/r.txt get kept
   "yes"


.. _example_mv_test_25_5:

A hard link is a new name, not a move, while the old name lives
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Linking a tagged file leaves the metadata where it was; linking and removing the original together moves it to the surviving name

**Set metadata:**

.. code-block:: console

   $ touch h.txt; fae h.txt set 'linked="yes"'; ln h.txt h2.txt


.. _example_mv_test_25_5a:

The original keeps its metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_a/h.txt get linked
   "yes"


.. _example_mv_test_25_5b:

The link has none
~~~~~~~~~~~~~~~~~

Link and remove the original together: a move

**Command:**

.. code-block:: console

   $ fae repo_a/h2.txt get; echo "exit=$?"
   exit=3

**Set metadata:**

.. code-block:: console

   $ touch h3.txt; fae h3.txt set 'relinked="yes"'; ln h3.txt h4.txt; rm h3.txt


.. _example_mv_test_25_5c:

The surviving name carries it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo_a/h4.txt get relinked
   "yes"


.. _example_mv_test_25_5d:

The removed name is no longer tracked
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo_a/h3.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_25_7:

Daemon alive after moves behind a backlog
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae daemon status
   HEALTHY pid=12345 version=3.7.2 global_state=~/.fae-global

