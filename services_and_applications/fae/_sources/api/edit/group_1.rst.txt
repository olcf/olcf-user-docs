.. _examples_edit_group_1:

Create Metadata for a Single Path
=================================

When exactly one path is given to edit and it has no metadata yet, fae
creates an empty document for it and opens that.

DESIGN DECISIONS:

- Naming one file is a request: the user wants metadata on it, so it is
  registered (mapping entry, fae record, empty {} user document) and opened

- The document is published BEFORE the editor opens, so an edit abandoned
  unsaved still leaves the file tracked with {} rather than half-registered

- An INFO line on stderr says a document was created
- The editor is handed a SCRATCH file, never the document's own path; fae
  parses what was saved and writes it, so a mangled save never lands

- A saved edit becomes the file's metadata verbatim, and the scratch file is
  removed once it has landed

- Directories are trackable the same way as files
- A nested repository root is an entry in its PARENT: its own 
  describes what is inside it, the directory as an object belongs to
  whoever contains it

- The repository you are standing in has no enclosing repository, so naming
  it is a refusal and the editor is never launched


.. _example_edit_test_1_1:

Single untracked file is created and edited
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae ./new.txt edit registers new.txt and opens its document

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./new.txt edit
   INFO new.txt: no metadata yet; created an empty document

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_1``.


.. _example_edit_test_1_1a:

new.txt is now in the mapping
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_mapped repo new.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_1a``.


.. _example_edit_test_1_1b:

the editor was handed a scratch file for new.txt
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_editor\_opened new.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_1b``.


.. _example_edit_test_1_2:

Created document is empty
~~~~~~~~~~~~~~~~~~~~~~~~~

get on the freshly created file returns the empty document

**Command:**

.. code-block:: console

   $ fae "new.txt" get
   {}

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_2``.


.. _example_edit_test_1_3:

Creation is announced
~~~~~~~~~~~~~~~~~~~~~

stderr carries an INFO line naming the created document

**Command:**

.. code-block:: console

   $ cd 'repo' && touch other_info.txt && fae ./other_info.txt edit 2>&1
   INFO other_info.txt: no metadata yet; created an empty document

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_3``.


.. _example_edit_test_1_4:

A saved edit becomes the metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

An editor that writes a document leaves it as the file's metadata

**Command:**

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='write-editor' fae ./other.txt edit
   INFO other.txt: no metadata yet; created an empty document

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_4``.


.. _example_edit_test_1_4a:

saved value is readable with get
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

1.4a saved value is readable with get

**Get metadata:**

.. code-block:: console

   $ fae other.txt get created
   true


.. _example_edit_test_1_4b:

a merged edit leaves no scratch file behind
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_no\_scratch\_left

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_4b``.


.. _example_edit_test_1_5:

Single untracked directory is created and edited
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Directories are trackable; a lone directory is registered and opened

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./newdir edit
   INFO newdir: no metadata yet; created an empty document

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_5``.


.. _example_edit_test_1_5a:

newdir is now in the mapping
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_mapped repo newdir

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_5a``.


.. _example_edit_test_1_5b:

the editor was handed a scratch file for newdir
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_editor\_opened newdir

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_5b``.


.. _example_edit_test_1_6:

Nested repository root is edited in its parent
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A nested root is an ordinary entry in the repository that contains it

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./child edit
   INFO child: no metadata yet; created an empty document

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_6``.


.. _example_edit_test_1_6a:

the editor was handed a scratch file for child
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_editor\_opened child

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_6a``.


.. _example_edit_test_1_6b:

child is in the parent's mapping
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_mapped repo child

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_6b``.


.. _example_edit_test_1_6c:

child is not in its own mapping
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_not\_mapped child .

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_6c``.


.. _example_edit_test_1_7:

The repository you are standing in is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The outermost root has nowhere to go; naming it fails cleanly

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . edit; echo "exit=$?"
   ERROR repo is a repository root; it has no metadata of its own.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_7``.


.. _example_edit_test_1_7a:

the editor was never launched
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_editor\_not\_launched

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_7a``.

