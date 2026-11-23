.. _examples_edit_group_2:

Skip Untracked Paths Among Several
==================================

When more than one path is given, the ones without metadata are skipped with
a WARNING and the editor opens on the rest.

DESIGN DECISIONS:

- Several paths are a selection, usually a shell glob like ./\*, so fae must
  not silently start tracking a whole directory: untracked paths are skipped

- Each skip is a WARNING on stderr naming the path
- The editor receives one scratch file per editable document, in
  command-line order

- Skipped paths are NOT added to the mapping
- A nested repository root is an entry in its PARENT, so among several
  paths it is skipped for being untracked like any other directory

- If nothing remains editable the command fails cleanly and the editor is
  never launched

- Skipping never touches the metadata of the paths that were edited


.. _example_edit_test_2_1:

Untracked path among tracked ones is skipped
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

tracked1, untracked, tracked2: the editor gets tracked1 then tracked2

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./tracked1.txt ./untracked.txt ./tracked2.txt edit
   WARNING untracked.txt: not tracked (no metadata to edit); skipping

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_1``.


.. _example_edit_test_2_1a:

editor opened the two tracked documents in order
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_editor\_opened tracked1.txt tracked2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_1a``.


.. _example_edit_test_2_1b:

untracked.txt was not added to the mapping
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_not\_mapped repo untracked.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_1b``.


.. _example_edit_test_2_1c:

The skip is a WARNING naming the path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

stderr carries a WARNING line naming untracked.txt

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./tracked1.txt ./untracked.txt ./tracked2.txt edit 2>&1
   WARNING untracked.txt: not tracked (no metadata to edit); skipping

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_1c``.


.. _example_edit_test_2_2:

A glob over a mixed directory edits only the tracked files
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

./\* includes untracked files and a nested repository; only tracked documents open

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./* edit
   WARNING child: not tracked (no metadata to edit); skipping
   WARNING untracked.txt: not tracked (no metadata to edit); skipping

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_2``.


.. _example_edit_test_2_2a:

editor opened exactly the tracked documents
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_editor\_opened tracked1.txt tracked2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_2a``.


.. _example_edit_test_2_2b:

untracked.txt still not tracked
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_not\_mapped repo untracked.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_2b``.


.. _example_edit_test_2_2c:

child still not tracked
~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_not\_mapped repo child

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_2c``.


.. _example_edit_test_2_2d:

No traceback on the glob
~~~~~~~~~~~~~~~~~~~~~~~~

The output must not contain a Python traceback

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./* edit 2>&1
   WARNING child: not tracked (no metadata to edit); skipping
   WARNING untracked.txt: not tracked (no metadata to edit); skipping

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_2d``.


.. _example_edit_test_2_3:

Only untracked paths, several: nothing to edit
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Two untracked paths are both skipped and the command fails cleanly

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./u1.txt ./u2.txt edit; echo "exit=$?"
   WARNING u1.txt: not tracked (no metadata to edit); skipping
   WARNING u2.txt: not tracked (no metadata to edit); skipping
   ERROR Nothing to edit: none of the given paths has metadata.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_3``.


.. _example_edit_test_2_3a:

the editor was never launched
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_editor\_not\_launched

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_3a``.


.. _example_edit_test_2_3b:

u1.txt not added
~~~~~~~~~~~~~~~~

Checked: test\_not\_mapped repo u1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_3b``.


.. _example_edit_test_2_3c:

u2.txt not added
~~~~~~~~~~~~~~~~

Checked: test\_not\_mapped repo u2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_3c``.


.. _example_edit_test_2_4:

Nested repository root among others is skipped
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

tracked1 and child: the editor gets tracked1 only

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./tracked1.txt ./child edit
   WARNING child: not tracked (no metadata to edit); skipping

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_4``.


.. _example_edit_test_2_4a:

editor opened tracked1 only
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_editor\_opened tracked1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_4a``.


.. _example_edit_test_2_4b:

The skip names the untracked path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

stderr says child is not tracked, not that it is a repository root

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./tracked1.txt ./child edit 2>&1
   WARNING child: not tracked (no metadata to edit); skipping

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_4b``.


.. _example_edit_test_2_5:

tracked1's metadata is unchanged
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

2.5 tracked1's metadata is unchanged

**Get metadata:**

.. code-block:: console

   $ fae tracked1.txt get name
   "one"


.. _example_edit_test_2_5a:

tracked2's metadata is unchanged
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

2.5a tracked2's metadata is unchanged

**Get metadata:**

.. code-block:: console

   $ fae tracked2.txt get name
   "two"

