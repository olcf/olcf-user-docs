.. _examples_edit_group_3:

Refusals Without a Terminal
===========================

fae writes the document, the editor does not. That gives edit two decisions
it never used to have, and this group is those decisions taken with no
terminal to ask at -- edit in a script, a hook, or CI.

DESIGN DECISIONS:

- What the editor saved must be a single JSON object; anything else is
  refused and NOTHING is written, where the old command stored the mangled
  text and left fae status to report it later

- A refusal never throws the user's work away: the scratch file stays and the
  error names it

- If the document changed while the editor was open the edit does not land,
  because overwriting somebody else's write silently is the one outcome
  nobody can undo

- Passing --force says overwrite it anyway, and is the only way to get that
  without a terminal

- Every refusal is a clean error, never a traceback


.. _example_edit_test_3_1:

Invalid JSON is refused, not stored
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

An editor that saved broken JSON must not have it land

**Command:**

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='garbage-editor' fae ./bad.txt edit; echo "exit=$?"
   ERROR bad.txt: the file is not valid JSON: Expecting value: line 2 column 1 (char 14)
     Nothing was saved. Your edit is kept at scratch/fae-edit-bad.txt-XXXXXXXX.json
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_1``.


.. _example_edit_test_3_1a:

the document is untouched
~~~~~~~~~~~~~~~~~~~~~~~~~

3.1a the document is untouched

**Get metadata:**

.. code-block:: console

   $ fae bad.txt get keep
   "me"


.. _example_edit_test_3_1b:

the user's work is kept in its scratch file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_scratch\_kept bad.txt unclosed

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_1b``.


.. _example_edit_test_3_2:

A JSON value that is not an object is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

[1, 2, 3] parses and is still not metadata

**Command:**

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='list-editor' fae ./bad.txt edit; echo "exit=$?"
   ERROR bad.txt: the file must contain a single JSON object, got list
     Nothing was saved. Your edit is kept at scratch/fae-edit-bad.txt-XXXXXXXX.json
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_2``.


.. _example_edit_test_3_2a:

the document is still untouched
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.2a the document is still untouched

**Get metadata:**

.. code-block:: console

   $ fae bad.txt get keep
   "me"


.. _example_edit_test_3_3:

A concurrent write stops the edit landing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Somebody else wrote the document while the editor was open

**Command:**

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='conflicting-editor' fae ./raced.txt edit; echo "exit=$?"
   ERROR raced.txt: the document changed while you were editing, so nothing was saved.
     Your edit is kept at scratch/fae-edit-raced.txt-XXXXXXXX.json
     Re-run the edit, or pass --force to apply it anyway.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_3``.


.. _example_edit_test_3_3a:

the other writer's value is the one that stands
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

3.3a the other writer's value is the one that stands

**Get metadata:**

.. code-block:: console

   $ fae raced.txt get theirs
   "yes"


.. _example_edit_test_3_3b:

the refused edit is kept in its scratch file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_scratch\_kept raced.txt mine

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_3b``.


.. _example_edit_test_3_3c:

The refusal names the way past it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The error tells the user that --force applies the edit anyway

**Command:**

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='conflicting-editor' CONFLICT_FILE=raced.txt fae ./raced.txt edit 2>&1
   ERROR raced.txt: the document changed while you were editing, so nothing was saved.
     Your edit is kept at scratch/fae-edit-raced.txt-XXXXXXXX.json
     Re-run the edit, or pass --force to apply it anyway.

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_3c``.


.. _example_edit_test_3_4:

--force applies over a concurrent write
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With no terminal to ask at, --force is how the user says overwrite it

**Command:**

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='conflicting-editor' fae ./forced.txt edit --force
   INFO forced.txt: metadata updated (forced)

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_4``.


.. _example_edit_test_3_4a:

the edit is what stands
~~~~~~~~~~~~~~~~~~~~~~~

3.4a the edit is what stands

**Get metadata:**

.. code-block:: console

   $ fae forced.txt get mine
   "yes"


.. _example_edit_test_3_4b:

a forced edit still cleans up after itself
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_no\_scratch\_left

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_4b``.


.. _example_edit_test_3_5:

No traceback from any refusal
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Refusing an edit is an error, not a crash

**Command:**

.. code-block:: console

   $ cd 'repo' && FAE_REPO_EDITOR='garbage-editor' fae ./bad.txt edit 2>&1
   ERROR bad.txt: the file is not valid JSON: Expecting value: line 2 column 1 (char 14)
     Nothing was saved. Your edit is kept at scratch/fae-edit-bad.txt-XXXXXXXX.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_5``.

