``edit``
========

``fae <path> edit`` opens a file's metadata in your editor as a JSON document
and stores what you save. Introduced in :doc:`../../user_guide/basic_usage`.
The examples in the final appendix come from the test suite.

Syntax
------

.. code-block:: console

   $ fae <path>... edit [--force]

``edit`` is for inspecting and correcting a document by hand. For scripted
changes, use ``set`` and ``rm``.

Options
-------

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Option
     - Effect
   * - ``--force``
     - Apply your edit even if the metadata changed while the editor was
       open. Only matters without a terminal; at a terminal you are asked.

Which Editor Opens
------------------

The first of these that is set:

#. the ``FAE_REPO_EDITOR`` environment variable;
#. the ``editor`` setting in your user ``config.json`` (never a repository's;
   see :ref:`settings-precedence`);
#. the ``VISUAL`` environment variable;
#. the ``EDITOR`` environment variable;
#. ``vi``.

The value must name one program, by name or path; it cannot include
arguments (``"code --wait"`` is refused as an editor that cannot be found).
An editor that returns at once and keeps running in its own window must be
told to wait, or ``edit`` reads the file before you have changed it. Put the
option in a small script and name the script. For VS Code:

.. code-block:: bash

   #!/bin/sh
   # ~/bin/code-wait
   exec code --wait "$@"

.. code-block:: console

   $ chmod +x ~/bin/code-wait
   $ export FAE_REPO_EDITOR=~/bin/code-wait

An editor that cannot be found is an error, and nothing is opened:

.. include:: ../snippets/tracebacks/test_T06.rst

What Is Saved
-------------

What you save replaces the file's metadata **verbatim**, as long as it is a
single JSON object. Unlike ``set``, keys you delete in the editor are
removed. Quitting without saving changes nothing.

* **An empty object** (``{}``) is saved as an empty document. The file stays
  tracked, with no keys. (Removing the last key with ``rm`` untracks it.)
* **Anything other than an object**, or text that is not JSON, is refused. At
  a terminal you can reopen it to fix it, or discard it. Without a terminal,
  nothing is saved, ``edit`` exits ``1``, and your text is kept in a file the
  message names:

  .. include:: ../snippets/edit/test_3_2.rst

  The kept file is in your temporary directory (``$TMPDIR``, usually
  ``/tmp``). Delete it once you have what you need.
* **The editor's exit status is ignored.** Whatever the editor left in the
  file is saved, even if it exited with an error. To abandon an edit, quit
  without saving.

Changes Made While You Were Editing
-----------------------------------

``edit`` never silently overwrites a change someone else made to the same
metadata while your editor was open. At a terminal it asks whether to apply
yours anyway, cancel, or reopen from the current version. Without a terminal,
nothing is saved, your version is kept in a file the message names, and
``edit`` exits ``1``; ``--force`` applies yours instead:

.. include:: ../snippets/edit/test_3_3.rst

Paths
-----

* **One path with no metadata** is given an empty document and opened, and
  FAE says so: naming one file means you want metadata on it.

  .. include:: ../snippets/edit/test_1_1.rst

  This also happens for a path that does not exist. The new entry is then
  reported by ``fae status`` as orphaned and as damaged metadata. Check the
  path before editing.
* **Several paths** are opened one after another. Those without metadata are
  skipped with a warning, so a shell wildcard never starts tracking a whole
  directory. If none has metadata, nothing is opened:

  .. include:: ../snippets/edit/test_2_3.rst

* **A repository root** has no metadata of its own, and is refused.
* **-r** is refused (``ERROR Edit does not support path recursion.``).
* **-** is refused, because the editor needs the terminal (see
  :ref:`pipelines`).
* **Symbolic links** are refused, as for ``set`` and ``rm``.

Damaged Metadata
----------------

If the stored metadata cannot be read, ``edit`` reports where and refuses to
open it rather than presenting a partial document. The appendix examples
(group 4) show the messages.

Exit Status
-----------

.. list-table::
   :header-rows: 1
   :widths: 10 90

   * - Code
     - Meaning
   * - ``0``
     - The edit was saved, or there was nothing to save.
   * - ``1``
     - Nothing was saved: the text was not a single JSON object, the
       metadata changed while the editor was open (without ``--force``), the
       editor could not be found, none of the paths had metadata, a path was
       a repository root, or the stored metadata is damaged.
   * - ``2``
     - The paths were to be read from standard input (``-``).

See :ref:`exit-codes` for the codes shared by all commands.

See :ref:`appendix_edit` for the complete test cases.
