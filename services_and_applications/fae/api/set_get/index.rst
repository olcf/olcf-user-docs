``set`` and ``get``
===================

``set`` writes metadata and ``get`` reads it. Introduced in
:doc:`../../user_guide/basic_usage`. The examples in the final appendix come from the
test suite.

.. Output on this page not taken from a test is verified by hand against the release these docs describe; pending
   test-suite snippets. Error messages print absolute paths; the
   repository's path is shown as /data/run7.

The ``set`` Command
-------------------

Syntax
^^^^^^

.. code-block:: console

   $ fae <path>... [-r] set 'KEY=VALUE'
   $ fae <path>... [-r] set 'KEY+=VALUE'
   $ fae <path>... [-r] set '<JSON object>'
   $ fae <path>... [-r] set <file.json>
   $ echo '<JSON object>' | fae <path>... set
   $ fae - set 'KEY=VALUE'

``set`` has no options.

**One assignment per command.** The assignment forms take exactly one
``KEY=VALUE``. A second one is not a second key: it is joined to the first
value, with a space. If the result is a plain string, it is stored as one
value, silently: ``fae a.txt set status=done count=11`` stores
``{"status": "done count=11"}``. Otherwise it is refused:

.. code-block:: console

   $ fae a.txt set 'a=1' 'b="x"'
   ERROR Unparseable metadata expression: '"1 b="x""'

   ❌ Failed to parse value for key 'a': "1 b="x""
   ...

To set several keys in one command, give a JSON object instead (see
`Documents`_).

**Several paths** get the same assignment: ``fae a.txt b.txt set k=1``.

The Rule: ``set`` Assigns
^^^^^^^^^^^^^^^^^^^^^^^^^

The key you name becomes exactly the value you give; every key you do not
name is left alone. Running the same ``set`` twice leaves the same document.
A list is a value, not a container: setting it replaces the whole list,
unless you index into it.

.. code-block:: console

   $ fae f set sim.temp=310          # changes one leaf; sim.steps is untouched
   $ fae f set 'sim.steps=[9]'       # sim.steps IS [9] now, however long it was
   $ fae f set 'sim.steps[1]=7'      # element 1 is 7; the others are untouched
   $ fae f set 'sim={"temp": 310}'   # sim IS {"temp": 310} now; sim.steps is gone

Value Types
^^^^^^^^^^^

A value that parses as JSON is stored as that JSON. Anything else that is a
plain word is stored as a string. Quotes are needed only for a string with
spaces or other special characters, or to keep something that looks like a
number, boolean or ``null`` a string.

.. list-table::
   :header-rows: 1
   :widths: 45 55

   * - Command
     - Stored value
   * - ``set name=apple``
     - the string ``"apple"``
   * - ``set 'name="John Doe"'``
     - the string ``"John Doe"``
   * - ``set count=42``
     - the number ``42``
   * - ``set 'label="42"'``
     - the string ``"42"``
   * - ``set ratio=1.5e-6``
     - the number ``1.5e-06``
   * - ``set validated=true``
     - the boolean ``true``
   * - ``set 'tags=["alpha", "beta"]'``
     - a list of two strings
   * - ``set 'tags=[alpha,beta]'``
     - the same list: plain words in a list are strings too
   * - ``set 'address={"street": "main", "number": 233}'``
     - an object
   * - ``set note=``
     - the empty string ``""``
   * - ``set reviewed``
     - ``null`` (a key with no ``=``)
   * - ``set reviewed=null``
     - ``null``

A value that is neither valid JSON nor a plain word, such as ``00123``
(a JSON number may not have leading zeros), is refused rather than guessed
at. Quote it to store it as a string.

.. warning::

   **An argument that names an existing file is read as that file.** ``fae
   data.csv set reviewed`` stores the contents of a file called ``reviewed``
   in the current directory if there is one, and fails if that file is not
   JSON. Write ``reviewed=null`` instead.

Keys
^^^^

* **Dots** nest: ``experiment.params.temp=300`` creates the objects
  ``experiment`` and ``params`` as needed.
* **Keys with other characters**, such as ``-``, a space, or a literal dot,
  are written in double quotes, as in ``find`` and jq. Unquoted, they are
  refused with a message about query syntax:

  .. code-block:: console

     $ fae a.txt set 'special-key=1'
     ERROR Invalid query syntax pattern: '.special-key'
     $ fae a.txt set '"special-key"=1'
     $ fae a.txt set '"a.b"=1'          # one key named a.b, not a nested b

* **Indexes** name one list element: ``tags[0]`` is the first and
  ``tags[-1]`` the last. An index equal to the list's length appends. An
  index further past the end pads the gap with ``null``, so ``'l[4]=z'`` on
  ``["a"]`` gives ``["a", null, null, null, "z"]``. A list that does not
  exist yet is created and padded the same way.

Appending With +=
^^^^^^^^^^^^^^^^^

``KEY+=VALUE`` adds to the list at ``KEY``: ``["a", "b"] += "c"`` gives
``["a", "b", "c"]``, and a list value is concatenated: ``["a"] += ["b",
"c"]`` gives ``["a", "b", "c"]``. Duplicates are kept, as with jq's ``+=``. A
missing key becomes the list. A key holding anything other than a list is
refused: ``+=`` is the list operator, not arithmetic.

Unlike ``=``, ``+=`` is not repeatable: running it twice appends twice.

Documents
^^^^^^^^^

A JSON object, given as an argument, as the name of a file, or on standard
input, is a batch of assignments, one for each leaf. Objects in it are
walked, so ``'{"sim": {"temp": 310}}'`` means the same as ``sim.temp=310``
and leaves ``sim.steps`` alone. Lists and scalars in it are assigned
outright. The document must be a JSON object; keys need not be quoted
(``'{ key: "value" }'`` works). A ``null`` in a document stores ``null``; to
delete a key, use ``rm``.

Standard Input
^^^^^^^^^^^^^^

.. warning::

   **set reads standard input whenever it is not a terminal, even when given
   KEY=VALUE.** It reads all of it before applying the assignment. In a
   ``while read`` loop, the first ``set`` swallows the rest of the list; where
   standard input is left open (some job runners, ``ssh`` without ``-n``),
   ``set`` waits until it closes. In scripts, use ``fae "$f" set 'k=v' <
   /dev/null``, or pipe the paths to ``fae - set``.

With ``-`` as the path, standard input carries the paths, one per line, so
the metadata must be given as an argument; ``fae - set`` with nothing after
it is an error. See :ref:`pipelines`.

Directories and -r
^^^^^^^^^^^^^^^^^^

A directory can have metadata like a file. ``fae sub set k=1`` sets it on
``sub`` itself. With ``-r``, the assignment is made on the directory **and on
every file and directory beneath it**, including ones that had no metadata:

.. code-block:: console

   $ fae sub -r set r=1
   $ fae . -r get --paths
   [
       {"sub": {"r": 1}},
       {"sub/c.txt": {"r": 1}},
       {"sub/deep": {"r": 1}},
       {"sub/deep/d.txt": {"r": 1}}
   ]

(output condensed). ``-r set`` also writes into subrepositories below the
directory; see :doc:`../../user_guide/subrepos`.

What ``set`` Refuses, and What It Does Not
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

* **Symbolic links** are refused; FAE keeps no metadata on links:

  .. code-block:: console

     $ fae link.txt set k=1
     ERROR /data/run7/link.txt is a symbolic link to a.txt; fae keeps no metadata on links. Name the file it points to instead: /data/run7/a.txt

* **A path that does not exist is not refused.** ``set`` records the
  metadata anyway. ``fae status`` then reports that path as orphaned, and
  also lists it under *Damaged Metadata*, because FAE's record for it has no
  content hash. Check the path before setting metadata on it.
* **Keys an ingest plugin owns**: ``set`` warns that the next ``ingest`` will
  replace the value (see :doc:`../ingest/index`).
* Sharing: in a shared repository, metadata is refused for a file that fewer
  people can read than can read the metadata (see
  :ref:`shared-metadata-visibility`).

Exit Status
^^^^^^^^^^^

``set`` prints nothing when it succeeds.

.. list-table::
   :header-rows: 1
   :widths: 10 90

   * - Code
     - Meaning
   * - ``0``
     - The metadata was set, or ``-`` received no paths.
   * - ``1``
     - Nothing was set: a value that cannot be parsed, a document that is
       not a JSON object, ``+=`` on a key that is not a list, ``[]`` in an
       assignment, a special file such as a FIFO, damaged stored metadata,
       or ``-`` with no metadata argument.
   * - ``78``
     - The repository is shared and the file is readable by fewer people
       than the metadata would be (see :doc:`../../user_guide/sharing`).

See :ref:`exit-codes` for the codes shared by all commands.

The ``get`` Command
-------------------

Syntax
^^^^^^

.. code-block:: console

   $ fae <path>... [-r] get [-a] [-v] [-p | --no-paths] [--private] ['KEY']
   $ fae - get ['KEY']

Options
^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 25 75

   * - Option
     - Effect
   * - ``-a``, ``--all``
     - Also print FAE's own record of the file (see below).
   * - ``-v``, ``--verbose``
     - Say on standard error why nothing was printed for a path: no metadata,
       or no such key.
   * - ``-p``, ``--paths``
     - Key each document by its path, even for a single path.
   * - ``--no-paths``
     - Never key by path.
   * - ``--private``
     - With ``-r``, also search subrepositories only you can read (see
       :doc:`../../user_guide/subrepos`).

There is no ``--json`` option: the output is always JSON. On a terminal it
is coloured; piped, it is plain JSON, ready for ``jq``.

What It Prints
^^^^^^^^^^^^^^

* **No key:** the whole document.
* **A key:** only that value, in the same key syntax as ``set``, including
  quoted keys (``get '"a.b"'``) and ``[]`` over a list:

  .. code-block:: console

     $ fae a.txt set 'books=[{"p": 1}, {"p": 2}]'
     $ fae a.txt get 'books[].p'
     [
         1,
         2
     ]

  Quote any key containing brackets: ``[]`` is a wildcard to the shell.
* **Several paths:** a JSON list with one single-key object per path that has
  something to print. Paths with no metadata, or without the key, are left
  out. The paths are relative to the **repository root**, not the current
  directory (``find`` prints them relative to the current directory):

  .. code-block:: console

     $ cd sub
     $ fae c.txt deep/d.txt get r
     [
         {
             "sub/c.txt": 1
         },
         {
             "sub/deep/d.txt": 1
         }
     ]

* **A directory**, without ``-r``, prints the directory's own metadata.
  ``.`` is the exception: it stands for every entry directly inside the
  current directory, so ``fae . get`` prints a list. With ``-r``, every
  tracked path at or below the directory is printed, including entries whose
  files are gone.

* **-a** prints a list of two documents: FAE's record of the file (its
  internal UUID, content hash and hash algorithm, file type, modification
  time, inode, device and creation time), then your metadata.

Exit Status
^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 10 90

   * - Code
     - Meaning
   * - ``0``
     - Something was printed. A key set to ``null`` counts: ``get`` prints
       ``null``.
   * - ``1``
     - An error, such as no repository.
   * - ``3``
     - Nothing to print: no path had metadata, or none had the key. Nothing
       is printed either, unless you add ``-v``.

.. include:: ../snippets/set_get/test_35_13.rst

.. include:: ../snippets/set_get/test_35_20.rst

``get`` returns ``0`` even if the metadata it read was damaged; ``fae
status`` reports damage. See :ref:`exit-codes` for the codes shared by all
commands.


See :ref:`appendix_set_get` for the complete test cases.
