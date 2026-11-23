.. _examples_mv_group_5:

Move Within Same Repo
=====================

Tests that moves within the same repository (not cross-repo) are handled
correctly. The daemon must update metadata paths without duplicating data.

DESIGN DECISIONS:

- Intra-repo moves are simpler: metadata stays in the same .fae folder
- Only the path/key for the metadata needs updating, not the data itself
- File renames (same directory, different name) are a special case of moves
- The daemon must detect that source and destination are in the same repo
- No metadata should be orphaned after an internal move

Internal moves are common (reorganizing files within a project) and must
be seamless. The user shouldn't notice any difference from cross-repo moves.


.. _example_mv_test_5_1a:

Internal move preserves metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

5.1a Internal move preserves metadata

**Command:**

.. code-block:: console

   $ fae repo_a/subdir/internal.txt get
   {
       "type": "internal"
   }


.. _example_mv_test_5_1b:

Internal move value correct
~~~~~~~~~~~~~~~~~~~~~~~~~~~

5.1b Internal move value correct

**Get metadata:**

.. code-block:: console

   $ fae repo_a/subdir/internal.txt get type
   "internal"


.. _example_mv_test_5_1c:

Internal move - original location cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

5.1c Internal move - original location cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/internal.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_5_2a:

Rename preserves metadata
~~~~~~~~~~~~~~~~~~~~~~~~~

5.2a Rename preserves metadata

**Command:**

.. code-block:: console

   $ fae repo_a/new_name.txt get
   {
       "renamed": false
   }


.. _example_mv_test_5_2b:

Old name has no metadata
~~~~~~~~~~~~~~~~~~~~~~~~

5.2b Old name has no metadata

**Command:**

.. code-block:: console

   $ fae repo_a/original_name.txt get; echo "exit=$?"
   exit=3

