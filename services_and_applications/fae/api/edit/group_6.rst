.. _examples_edit_group_6:

Choosing the editor
===================

Tests which editor fae edit opens, and that edit takes its paths only from
the command line.

DESIGN DECISIONS:

- FAE\_REPO\_EDITOR is used when set, whatever VISUAL and EDITOR say: it is
  the way to give fae an editor of its own

- Otherwise VISUAL is used, and EDITOR only when VISUAL is not set, the
  order other Unix tools follow

- edit does not read paths from standard input: '-' is not accepted as a
  path for edit, and the command is a usage error (exit 2) that opens no
  editor. An editor needs the terminal, which a pipe has taken

The editors here are stand-ins that print their own name and change
nothing, so each record shows which one ran.


.. _example_edit_test_6_1:

FAE\_REPO\_EDITOR wins over VISUAL and EDITOR
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With all three set, fae edit opens the editor FAE\_REPO\_EDITOR names

**Command:**

.. code-block:: console

   $ FAE_REPO_EDITOR=repo-editor VISUAL=visual-editor EDITOR=plain-editor fae a.txt edit 2>&1
   repo-editor ran

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_1``.


.. _example_edit_test_6_2:

Without FAE\_REPO\_EDITOR, VISUAL wins over EDITOR
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With VISUAL and EDITOR set, fae edit opens the editor VISUAL names

**Command:**

.. code-block:: console

   $ VISUAL=visual-editor EDITOR=plain-editor fae a.txt edit 2>&1
   visual-editor ran

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_2``.


.. _example_edit_test_6_3:

With only EDITOR set, EDITOR is used
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

EDITOR is the editor of last resort

**Command:**

.. code-block:: console

   $ EDITOR=plain-editor fae a.txt edit 2>&1
   plain-editor ran

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_3``.


.. _example_edit_test_6_4:

edit does not read paths from standard input
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae - edit is a usage error, exit 2, and no editor is opened

**Command:**

.. code-block:: console

   $ printf 'a.txt\n' | EDITOR=plain-editor fae - edit 2>&1; echo "exit=$?"
   ERROR edit does not read paths from standard input (`-`); name the files: fae <path> edit
   exit=2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_4``.

