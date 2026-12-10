Nested Repositories (Subrepositories)
=====================================

A FAE repository can live inside another one: a project-wide repository at
``/project/phoenix``, say, with a separate repository for ``analysis/`` that
can be shared or published on its own. A nested repository is a
**subrepository**.

Full syntax, options and exit codes: :ref:`cmd-fae-subrepo`.

.. Example output on this page is verified by hand against the release these docs describe; pending
   test-suite snippets. Absolute paths are shortened
   to /project/phoenix.

Where Metadata Goes
-------------------

Metadata always goes to the **closest** ``.fae`` above the file, whichever
directory you run the command from. Only the nearest repository counts; one
further up never takes a file that belongs to a nearer one.

.. code-block:: console

   $ cd /project/phoenix
   $ fae ./analysis/a.txt set 'stage="final"'    # stored in analysis/.fae
   $ fae ./top.txt set 'stage="final"'           # stored in phoenix/.fae

The subrepository's own root directory (``analysis/`` itself) is an entry in
its **parent**, so ``fae analysis edit`` edits it in ``phoenix/.fae``.

Recording a Subrepository
-------------------------

``fae init`` inside an existing repository does **not** record the new
repository in its parent unless you ask, because that writes to a different
repository, which may be shared. Without ``--register`` it prints a note:

.. code-block:: console

   $ cd /project/phoenix/analysis
   $ fae init
   INFO /project/phoenix/analysis is inside /project/phoenix and is not recorded in it.
     Searches from the parent span it only with --private; 'fae subrepo add /project/phoenix/analysis' records it.

To record it, use ``--register``. The subrepository must be readable by
everyone who can read the parent (see `Private Subrepositories Are Never
Advertised`_): in a shared parent, share the subrepository first, or give its
directory the parent's mode (for example ``chmod 2770 analysis``) before
``fae init``:

.. code-block:: console

   $ fae init --register        # record it in phoenix/.fae/subrepo.json

The record is a list of paths relative to the parent:

.. code-block:: json

   {
       "version": 1,
       "children": [
           "analysis"
       ]
   }

``subrepo.json`` is part of the parent repository, so it travels with it, as
``.gitmodules`` does. To manage it later:

.. code-block:: console

   $ fae subrepo ls                     # every subrepository below this one
   $ fae subrepo add ./analysis         # record one
   $ fae subrepo rm ./analysis          # stop recording one

``fae subrepo ls`` shows each subrepository's path, the mode of its ``.fae``,
who can read it, the sharing policy it declares, and whether this repository
records it:

.. code-block:: console

   $ fae subrepo ls
                 POSIX                         FAE
       PATH      MODE        AUDIENCE          DECLARED          REGISTERED
       analysis  drwxrws---  shared(avengers)  shared(avengers)  registered
       nested2   drwx------  private           private           unregistered
       scratch   -           missing           -                 registered

It lists subrepositories that are present but unrecorded (``nested2``), and
ones that are recorded but missing (``scratch``). A **NOTE** column appears
when something needs attention, for example ``more permissive than FAE
sharing policy`` for a subrepository whose ``.fae`` was opened up by hand
rather than with ``fae share set``.

``fae subrepo add`` prints ``Recorded analysis.`` and ``fae subrepo rm`` prints
``Removed analysis.``. Removing a record does not touch the subrepository.

Searching From a Parent
-----------------------

``find`` from a parent includes the subrepositories the parent has
**recorded**, and prints results relative to where you searched:

.. code-block:: console

   $ fae . -r find '.stage == "final"'
   top.txt
   analysis/a.txt

A subrepository that is not recorded is left out. ``--private`` also
includes your own unrecorded subrepositories, found by walking the
directories below the search root:

.. code-block:: console

   $ fae . -r find --private '.stage == "final"'
   top.txt
   analysis/a.txt
   scratch/s.txt

Without ``--private``, everyone who searches the same checkout gets the same
answer. A search started inside a subrepository never reaches up into its
parent.

Other Commands With ``-r`` From a Parent
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Not every command treats subrepositories the same way:

.. list-table::
   :header-rows: 1
   :widths: 34 33 33

   * - From the parent, with ``-r``
     - Recorded subrepository
     - Unrecorded subrepository
   * - ``find``, ``get``
     - included
     - left out (``find --private`` includes it)
   * - ``rm``, ``ingest``
     - left out
     - left out
   * - ``set``
     - **written to**
     - **written to**

.. warning::

   ``fae . -r set`` in a parent also sets the key on every file in every
   subrepository below it, recorded or not. ``rm`` and ``ingest`` never reach
   into a subrepository, so ``fae . -r rm`` from the parent does not undo it;
   run ``rm`` inside each subrepository.

Private Subrepositories Are Never Advertised
--------------------------------------------

Recording a subrepository writes its path into the parent, where everyone
who can read the parent sees it. So a subrepository whose ``.fae`` is
readable by **fewer** people than its parent's is not recorded there. (When
both are private, recording works.)

``fae subrepo add`` refuses with exit code ``78``:

.. code-block:: text

   ERROR Refusing to add /project/phoenix/secret to /project/phoenix.
     The parent's .fae is readable by the group 'avengers', the child's by you only.
     Recording the child there would publish its path to people who cannot open it.
     Open the child first (fae share set <group>, run inside the child), or leave it out -- it stays discoverable to you.

``fae init --register`` prints the same reason as a warning, but still exits
``0``, so in a script check ``fae subrepo ls`` afterwards:

.. code-block:: text

   WARNING /project/phoenix/secret was NOT recorded in /project/phoenix: the parent's .fae is readable by the group 'avengers' and this repository is readable by you only.
     Recording it would publish this path to people who cannot open it. Share this repository first, or leave it unrecorded.

The refusal leaves no trace of the child in the parent. Such a subrepository
still works normally; search it from the parent with ``--private``.

For the same reason, ``fae share set <group>`` on a parent refuses, with exit
code ``78``, while it records a subrepository the new group could not open,
and changes nothing:

.. code-block:: text

   refusing to share this repository while 1 subrepository would be exposed

     Sharing with 'avengers' makes this repository's .fae readable by that
     group, and .fae/subrepo.json names these subrepositories inside it.
     The group would learn their paths without being able to open them.

       analysis    readable by you only

     Fix one of:
       * stop advertising it, for each one above:
           fae subrepo rm analysis
       * open the subrepository first, run inside it:
           fae share set avengers

``fae subrepo ls`` highlights a recorded subrepository that the parent's
readers cannot open, in case one drifts into that state later.

Plugins and Ingest
------------------

Each repository has its own plugins. A subrepository does **not** use its
parent's plugins: the repository a file belongs to decides which plugin
ingests it, and each repository uses its own installed version. Install the
plugins you need in each subrepository. ``--use`` cannot pick a plugin from
another repository.

``fae . -r ingest`` from a parent does not descend into subrepositories;
run it inside each one. Naming a subrepository's file from the parent uses
the subrepository's plugins, and skips its files if it has none:

.. code-block:: console

   $ fae ./analysis/x.log ingest
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.

   Skipped, no ingestion plugin installed in their repository:
     /project/phoenix/analysis — 1 file. Install one with:  cd /project/phoenix/analysis && fae plugin install <path>

The Daemon
----------

Your daemon watches every repository you have run ``fae init`` in, nested or
not, and a move between a parent and a subrepository carries the metadata
across like any move between repositories (see :doc:`daemon`).

Troubleshooting
---------------

"Is in a Different Repository" Error
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

A file in a repository that is neither this one nor beneath it is refused,
even for reading. From inside a subrepository you cannot reach the parent's
files:

.. code-block:: console

   $ cd /project/phoenix/analysis
   $ fae ../top.txt get stage
   ERROR Error file /project/phoenix/top.txt is in a different repository /project/phoenix, you cannot add it to this one /project/phoenix/analysis.

Run the command from the parent, or from the directory that holds the
file.

Searches From the Parent Miss a Subrepository
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

A search from the parent includes only the subrepositories it records.
Check with ``fae subrepo ls``: an ``unregistered`` subrepository is left out
unless you add ``--private``, and is recorded with ``fae subrepo add`` (see
`Recording a Subrepository`_). A subrepository that fewer people can read than
the parent is never recorded (see `Private Subrepositories Are Never
Advertised`_).

See Also
--------

* :ref:`cmd-fae-subrepo`: syntax and exit codes
* :doc:`sharing`: sharing a repository, and what ``fae share set`` checks
* :doc:`custom_plugins`: installing plugins in each repository
* :doc:`daemon`: moves between repositories
