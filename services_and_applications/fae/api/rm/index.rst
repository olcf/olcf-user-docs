``rm``
======

``rm`` removes metadata: one key, or all of a path's metadata; it never
touches the file itself. Introduced in :doc:`../../user_guide/basic_usage`.
The examples in the final appendix come from the test suite.

.. Output on this page not taken from a test is verified by hand against the release these docs describe; pending
   test-suite snippets. Error messages print absolute paths; the
   repository's path is shown as /data/run7.

Syntax
------

.. code-block:: console

   $ fae <path>... rm 'KEY'
   $ fae <path>... rm
   $ fae <dir> -r rm 'KEY'
   $ fae <dir> -r rm [-y]
   $ fae - rm ['KEY']

Options
-------

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Option
     - Effect
   * - ``-y``, ``--yes``
     - With ``-r`` and no key, remove without asking. Goes before any key.

Removing One Key
----------------

``rm KEY`` removes that key and everything beneath it, and leaves the rest of
the document as it was. Keys use the same syntax as ``set`` and ``get``:

* **Dots** for nested keys: ``rm experiment.temperature``.
* **Quoted keys** for keys with other characters: ``rm '"special-key"'``.
* **Indexes** remove one list element, and the elements after it move down:
  ``rm 'colors[0]'`` on ``["r", "g", "b"]`` leaves ``["g", "b"]``;
  ``rm 'colors[-1]'`` removes the last.

**One key per command.** A second key is not a second removal; it is joined
to the first and refused:

.. code-block:: console

   $ fae a.txt rm k extra
   ERROR Invalid query syntax pattern: '.k extra'

Run ``rm`` once for each key.

**A missing key is an error:**

.. include:: ../snippets/rm/test_7_1.rst

Removing the last child of an object leaves the object, empty:
``{"empty": {"x": 1}}`` becomes ``{"empty": {}}``. The file still has
metadata and stays tracked.

Removing the Last Key
---------------------

If ``rm KEY`` removes the only top-level key a file had, the file ends where
``rm`` with no key would: it is no longer tracked. FAE says so, because you
did not ask for it in so many words:

.. include:: ../snippets/rm/test_11_3.rst

``get`` then prints nothing for the file and exits ``3``; ``get -v`` adds
``ERROR <path>: no metadata``. Setting any key on the file tracks it again.

Removing Everything
-------------------

``rm`` with no key removes all of the path's metadata, and FAE stops tracking
it. There is no confirmation and no undo. It prints nothing:

.. include:: ../snippets/rm/test_11_2.rst

On a **directory**, without ``-r``, ``rm`` removes only the directory's own
metadata. The files inside keep theirs; use ``-r`` to reach them.

``rm`` with no key on a path that has no metadata does nothing and exits
``0``. ``rm KEY`` on such a path is an error:

.. include:: ../snippets/rm/test_11_7.rst

Recursive Removal
-----------------

With ``-r`` (before ``rm``), every **tracked** path at or below the directory
is acted on, as ``-r get`` finds them, including entries whose files are
gone. ``-r`` does not reach into subrepositories.

* **With a key**, the key is removed wherever it exists. Paths without it are
  counted, not refused, and paths left with no metadata are untracked:

  .. code-block:: console

     $ fae . -r rm k
     INFO b.txt: no metadata left, no longer tracked
     INFO Skipped 4 paths without k

* **With no key**, every metadata document under the directory is removed.
  At a terminal, ``rm`` first lists the paths (up to a limit) and asks
  ``Proceed? [y/N]``. ``-y`` skips the question.

.. warning::

   **Without a terminal, -r rm does not ask.** In a script, a batch job, or
   with standard input redirected, ``fae <dir> -r rm`` removes every metadata
   document under ``<dir>`` at once, and prints nothing. The same is true of
   ``fae - rm`` with no key: every path piped in loses all its metadata.

Paths From Standard Input
-------------------------

``fae - rm KEY`` reads paths from standard input, one per line, taken
literally, so the output of ``find`` can choose the files:

.. code-block:: console

   $ fae . -r find 'status == "draft"' | fae - rm status

If no paths arrive, ``rm`` warns ``no paths on standard input; nothing to
do`` and exits ``0``. See :ref:`pipelines`.

Clearing Orphaned Metadata
--------------------------

When a tracked file has been deleted, or moved somewhere FAE could not
follow, ``fae status`` reports its metadata as *orphaned*. To discard it,
remove it by the path it was recorded under. The file does not need to
exist:

.. code-block:: console

   $ fae gone.txt rm

What Is Refused
---------------

**Symbolic links**, and paths through one, are refused; FAE keeps no metadata
on links:

.. code-block:: console

   $ fae link.txt rm
   ERROR /data/run7/link.txt is a symbolic link to a.txt; fae keeps no metadata on links. Name the file it points to instead: /data/run7/a.txt

Keys Written by an Ingest Plugin
--------------------------------

A key an ingest plugin wrote can be removed like any other, but FAE warns that
the next ``ingest`` will write it back. Ownership is recorded per top-level
key, so removing ``nwchem.method`` warns about ``nwchem``. If that key was
the file's last, the file is untracked as above, and the next ``ingest``
tracks it again.

Exit Status
-----------

``0`` on success, including when nothing needed removing; ``1`` on an
error: a missing key, a key on an untracked path, a symbolic link, or more
than one key. See :ref:`exit-codes` for the codes shared by all commands.

See :ref:`appendix_rm` for the complete test cases.
