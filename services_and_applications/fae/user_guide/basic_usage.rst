Basic Usage
===========

FAE keeps metadata about your files as JSON documents, and six commands work
with it: ``set``, ``get``, ``rm``, ``edit``, ``find`` and ``ingest``. Together
they let you add, read, remove, edit, search and extract metadata, and this
page shows each in use.

Full syntax and options: :doc:`../api/metadata_commands`. New to FAE? Start
with :doc:`quickstart`.

Every metadata command has the same shape: the paths come first, then any
``-r``, then the action and its arguments:

.. code-block:: console

   $ fae <path>... [-r] <action> [arguments]

With any of these commands, ``-r`` (recursive) must come **before** the command
name; see
`Where find looks`_.

.. note::

   The examples on this page are taken from runs of FAE's test suite against
   FAE |release|. Each shows the commands a test ran and the output it
   recorded. The tests use short file names such as ``f`` and ``data.txt``;
   a command with ``; echo "exit=$?"`` after it shows the exit code as well.

.. _setting-metadata:

Setting Metadata
----------------

The ``set`` command assigns metadata to files. Metadata values can be
strings, numbers, booleans, null, lists, or nested objects. Put the whole
assignment in single quotes, so that the shell passes it to FAE unchanged
(see the note in :doc:`quickstart`).

Simple Assignment
^^^^^^^^^^^^^^^^^

.. include:: ../api/snippets/set_get/test_1_1.rst

Nested Metadata
^^^^^^^^^^^^^^^

Dots in a key create nested objects:

.. include:: ../api/snippets/set_get/test_8_1.rst

How Values Work
^^^^^^^^^^^^^^^

**set assigns.** The key you name becomes exactly the value you give, and
every other key is left alone. Running the same ``set`` twice gives the same
result. A list is a single value: setting it replaces the whole list. Here
``steps`` was ``[1, 2, 3]``:

.. include:: ../api/snippets/set_get/test_37_1.rst

**+= appends** to a list, and keeps duplicates. Here ``tags`` was
``["a", "b"]``:

.. include:: ../api/snippets/set_get/test_37_8.rst

.. include:: ../api/snippets/set_get/test_37_9.rst

On a missing key, ``+=`` creates the list:

.. include:: ../api/snippets/set_get/test_37_11.rst

On a key that holds something other than a list, it is refused. Here ``n``
is ``1``:

.. include:: ../api/snippets/set_get/test_37_13.rst

.. warning::

   ``+=`` adds again every time it runs. Running the same ``set`` twice is
   harmless, but running the same ``set 'KEY+=VALUE'`` twice appends twice.

**Indexes** change one element: ``tags[0]`` is the first and ``tags[-1]`` the
last. Here ``tags`` was ``["a", "b", "c"]``:

.. include:: ../api/snippets/set_get/test_37_4.rst

An index one past the end appends:

.. include:: ../api/snippets/set_get/test_37_5.rst

An index further past the end fills the gap with ``null``:

.. include:: ../api/snippets/set_get/test_37_31.rst

**Types come from how you write the value.** A value that is valid JSON is
stored as that JSON: numbers, ``true``, ``false``, ``null``, and JSON objects
and lists. A plain word is stored as a string, and so are plain words inside
a list. A key with no value stores ``null``. To store something that looks
like a number as a string, put it in double quotes:

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Command
     - Stored value
   * - ``set 'count=8'``
     - the number ``8``
   * - ``set 'label="8"'``
     - the string ``"8"``
   * - ``set 'name=hello'``
     - the string ``"hello"``
   * - ``set 'flag=true'``
     - the boolean ``true``
   * - ``set 'tags=[a,b]'``
     - the list ``["a", "b"]``
   * - ``set 'code="00123"'``
     - the string ``"00123"``
   * - ``set 'x'``
     - ``null``

.. warning::

   **An argument that names an existing file is read as that file.** If the
   argument to ``set`` is the name of a file in the current directory, ``set``
   reads that file as a JSON document of metadata instead of using the
   argument. So ``fae data.csv set 'reviewed'``, meant to store
   ``reviewed: null``, stores the contents of a file called ``reviewed`` if one
   exists, and fails if that file is not JSON. Give such keys a value
   (``'reviewed=null'``), or run ``set`` from a directory without that file.

A value that is neither valid JSON nor a plain word is refused rather than
guessed at. ``00123`` is not a valid JSON number, because of its leading
zeros:

.. include:: ../api/snippets/set_get/test_21_7.rst

Use the same type for a key across files. ``find`` compares the number
``450`` and the string ``"450"`` differently:

.. include:: ../api/snippets/find/test_31_1.rst

.. include:: ../api/snippets/find/test_31_2.rst

.. _getting-metadata:

Getting Metadata
----------------

The ``get`` command prints metadata as JSON. Name a key to print only that
value:

.. include:: ../api/snippets/set_get/test_35_1.rst

With no key, ``get`` prints the whole document:

.. include:: ../api/snippets/set_get/test_15_1.rst

Given several files, ``get`` prints a list with one entry per file, keyed by
its path, and leaves out the files that do not have the key:

.. include:: ../api/snippets/set_get/test_35_14.rst

``--paths`` keys the output by path even for a single file, and
``--no-paths`` never does.

Nothing Found
^^^^^^^^^^^^^

When there is nothing to print, because the file has no metadata or lacks
the key, ``get`` prints nothing and exits with status ``3``. Scripts can test
for that without reading the output:

.. include:: ../api/snippets/set_get/test_35_2.rst

A key that was set to ``null`` is not a miss:

.. include:: ../api/snippets/set_get/test_35_6.rst

Add ``-v`` to be told why nothing was printed:

.. include:: ../api/snippets/set_get/test_35_19.rst

.. include:: ../api/snippets/set_get/test_35_20.rst

Removing Metadata
-----------------

The ``rm`` command removes a metadata key and leaves the others:

.. include:: ../api/snippets/rm/test_11_1.rst

With no key, it removes **all** of the file's metadata:

.. include:: ../api/snippets/rm/test_11_2.rst

.. warning::

   ``fae <file> rm`` with **no key** deletes **all** of that file's metadata.
   There is no undo.

``rm`` only changes metadata: the file itself is never modified or deleted.

**When a file stops being tracked.** ``rm`` with no key also stops FAE
tracking the file. So does removing the last remaining top-level key, and
FAE prints a line to say so:

.. include:: ../api/snippets/rm/test_11_3.rst

Removing the last key *inside* an object is different. The object itself is
still there, empty, so the file still has metadata and stays tracked, and
``rm`` prints nothing:

.. include:: ../api/snippets/rm/test_11_5.rst

To stop tracking such a file, remove the object too (``fae nested.txt rm a``),
or run ``rm`` with no key. Setting a key on an untracked file tracks it
again.

A file that has no metadata has nothing to remove, and ``rm`` exits with an
error:

.. include:: ../api/snippets/rm/test_11_7.rst

``rm`` also removes list elements by index; see :doc:`../api/rm/index` for
the details.

Editing Metadata
----------------

For changes that are awkward to make with ``set``, such as restructuring
nested values or reviewing a whole document at once, ``fae <file> edit`` opens
the file's metadata in a text editor, as JSON. When you save and close the
editor, FAE checks that the result is a single valid JSON object and applies
it.

**Which editor opens.** FAE does not have an editor of its own. It looks for
one in the places below, in this order, and uses the first that is set:

#. the ``FAE_REPO_EDITOR`` environment variable;
#. the ``editor`` setting in your user configuration file,
   ``~/.fae-global/config.json`` (for example ``{"editor": "nano"}``);
#. the ``VISUAL`` environment variable;
#. the ``EDITOR`` environment variable;
#. ``vi``.

The ``editor`` setting is read only from your own configuration file, never
from a repository's ``.fae/config.json``, so a repository you clone cannot
choose what runs on your machine (see :ref:`settings-precedence`).

**When you save and quit:**

When you save and close the editor:

* If what you saved is a valid JSON object, it replaces the file's metadata.
  If you quit without saving, nothing changes.
* If what you saved is not a valid JSON object, nothing is saved. A valid
  object looks like ``{"key": "value"}``. Neither a syntax mistake, such as a
  missing comma, nor a different kind of value, such as the list ``[1, 2]``, is
  accepted. FAE then does one of two things:

  - At a terminal, it tells you what is wrong and asks whether to fix it or
    discard your changes. If you choose to fix it, the editor reopens on your
    version. If you choose to discard, the metadata stays as it was.
  - Without a terminal, such as in a script, it cannot ask. It stops with an
    error and leaves the metadata as it was. The error gives the path of a
    file that holds your edit, so your work is not lost.
* If someone else changed the metadata while you were editing, ``edit`` does
  not overwrite their change.

  - At a terminal, it asks whether to apply your version anyway, reopen the
    editor on the current version, or cancel.
  - Without a terminal, it stops with an error and saves nothing. The error
    gives the path of a file that holds your version.

  ``--force`` applies your version without asking.

See :doc:`../api/edit/index` for these cases as the tests record them.

.. _finding-metadata:

Finding Files and Directories Matching Metadata
-----------------------------------------------

The ``find`` command searches the stored metadata and prints the path of each
file or directory whose metadata matches the query, one per line:

.. include:: ../api/snippets/find/test_1_1.rst

A search that matches nothing prints nothing and exits ``0``. See
:doc:`../api/find/index` for the full query syntax.

**Quoting the query.** The shell reads your command line before FAE does, and
several characters in a query mean something to the shell: ``>`` and ``<``
redirect, ``[]`` and ``*`` expand to file names, and ``( )`` start a subshell.
FAE accepts the query unquoted, in single quotes or in double quotes, and
joins unquoted words with spaces. The three styles differ in how much the
shell can change before FAE sees the query.

**Unquoted** suits simple queries with no special characters:

.. code-block:: console

   $ fae . find temperature
   $ fae . find status == converged
   $ fae . find store.price \> 10

It is the quickest to type. The costs are that every special character needs a
backslash (``\>``), a ``[]`` may be replaced by a matching file name, and
quote marks around a value are removed by the shell, so a value containing a
space (``name == "Maine Coon"``) is split into two words and the query breaks.
Tab completion adds the backslashes for you (see :doc:`completion`).

**Single quotes** pass the query to FAE exactly as written:

.. code-block:: console

   $ fae . find 'store.book[].price > 10 and store.book[].author == "Jane"'

Nothing inside is changed by the shell, so ``>``, ``[]``, ``( )`` and values
containing spaces all work, and you can use double quotes for string values
inside. This is the safest default, and the one to use for anything with
brackets or comparisons. The one limit is that a single quote cannot appear
inside the query.

**Double quotes** protect ``>``, ``<``, ``[]`` and ``( )`` too, but the shell
still replaces variables (``$name``) and some other characters inside them:

.. code-block:: console

   $ fae . find "temperature > $limit"
   $ fae . find "status == 'converged' and store.book[].price > 10"

Use them when you want the shell to fill in a value, as with ``$limit`` above.
Inside double quotes, write string values in single quotes (as shown) or bare;
the query parser accepts both, and this avoids escaping each double quote
(``\"``). The costs are that variables and backticks are expanded whether you
meant it or not, and in an interactive bash shell ``!`` can trigger history
expansion.

**Tab completion** works with all three styles and suggests keys, operators and
values as you type the query. See :doc:`completion`.

Where ``find`` Looks
^^^^^^^^^^^^^^^^^^^^

Without ``-r``, ``find`` tests only the paths you give it. ``.`` is the one
exception: it stands for the entries directly inside the current directory.

.. include:: ../api/snippets/find/test_32_1.rst

Any other directory is tested as an entry itself, and the files inside it
are not searched:

.. include:: ../api/snippets/find/test_32_2.rst

Add ``-r`` to search everything under a path:

.. include:: ../api/snippets/find/test_32_3.rst

``-r`` must come before ``find``. After it, it is an error:

.. include:: ../api/snippets/find/test_32_4.rst

The Order of the Results
^^^^^^^^^^^^^^^^^^^^^^^^

The order is the same every time you run the same search, but it can change
as the repository grows. Pipe the output through ``sort`` if you need it
alphabetical:

.. include:: ../api/snippets/find/test_33_4.rst

Files That Are Not on Disk
^^^^^^^^^^^^^^^^^^^^^^^^^^

``find`` reads only the ``.fae`` directory, never the files themselves. It
prints every path whose metadata matches, including the paths of files that
have been deleted or were never downloaded. Here ``doc1.txt`` and
``doc3.txt`` were deleted with ``rm``, not ``fae rm``:

.. include:: ../api/snippets/find/test_18_3.rst

If you need only the files that exist, check the results before using them.
``fae status`` lists tracked files that are missing (see :doc:`status`).

.. _pipelines:

Using fae in Pipelines
----------------------

Every file action except ``edit`` (that is ``get``, ``set``, ``rm``, ``find``
and ``ingest``) can read its paths from standard input. Write ``-`` where the
path goes:

.. include:: ../api/snippets/set_get/test_40_1.rst

``find`` prints one path per line, relative to the directory you run it from,
which is exactly what ``-`` reads, so its output can go straight into another
command, including another ``find``:

.. include:: ../api/snippets/find/test_29_4.rst

**How the paths are read:**

* **One path per line.** Blank lines are skipped. Only the line ending is
  removed, so a space is part of the name: the line ``stdin/a b.txt`` is one
  file. To pass a space-separated list, type it on the command line instead.
* **Taken literally.** ``*``, ``?`` and ``[`` in a path from standard input
  are ordinary characters, not wildcards:

  .. include:: ../api/snippets/set_get/test_40_4.rst

* **Mixed with typed paths.** Typed paths and piped paths are used together:

  .. include:: ../api/snippets/set_get/test_40_6.rst

* **Flags after the paths.** ``-r`` applies to each path read, exactly as if
  it were typed:

  .. include:: ../api/snippets/set_get/test_40_10.rst

**edit refuses** ``-``. It opens each file in your editor, which needs the
terminal, so it cannot also take its paths from a pipe. It says so and exits
``2``, the code of a usage error; name the files instead:

.. include:: ../api/snippets/edit/test_6_4.rst

**If no paths arrive**, for example because ``find`` matched nothing, there is
nothing to do: ``set``, ``rm``, ``find`` and ``ingest`` print a warning and
exit ``0``:

.. include:: ../api/snippets/set_get/test_40_7.rst

``get`` exits ``3``, its usual "nothing found":

.. include:: ../api/snippets/set_get/test_40_11.rst

**If nothing is piped in at all**, ``-`` refuses at once rather than waiting
for you to type paths:

.. include:: ../api/snippets/set_get/test_40_13.rst

**set needs its metadata on the command line.** With ``-``, standard input
carries the paths, so ``fae - set`` with nothing after it is an error:

.. include:: ../api/snippets/set_get/test_40_8.rst

Without ``-``, ``set`` still reads a whole JSON document from standard input:

.. include:: ../api/snippets/set_get/test_40_12.rst

.. warning::

   **In a script or loop, give each** ``set`` **its own empty input, or use**
   ``-``. ``set`` can take its metadata from a pipe, so whenever standard input
   is not a terminal it reads all of it first, even when you also give
   ``KEY=VALUE``. That causes two problems in scripts.

   **A** ``while read`` **loop stops after the first file.** The loop and
   ``set`` share the same input, so ``set`` consumes the lines the loop was
   about to read:

   .. code-block:: console

      $ printf 'f1.txt\nf2.txt\nf3.txt\n' | while read f; do fae "$f" set 'tagged=true'; done

   The loop reads ``f1.txt`` and runs ``set``, which reads and discards
   ``f2.txt`` and ``f3.txt``. The loop then finds nothing left. Only
   ``f1.txt`` is tagged, and every command exits ``0``, so nothing reports
   the two files that were skipped.

   **A** ``set`` **can wait forever.** If standard input is left open, as under
   some job runners and ``ssh`` without ``-n``, ``set`` does not return until
   it is closed.

   **What to do instead.** The simplest fix is to give FAE the paths on
   standard input with ``-`` and no loop. Then standard input carries only the
   paths, and the metadata comes from the argument:

   .. code-block:: console

      $ printf 'f1.txt\nf2.txt\nf3.txt\n' | fae - set 'tagged=true'

   **If you need a loop,** for example to run other commands for each file,
   add ``< /dev/null`` to the ``set`` command:

   .. code-block:: console

      $ printf 'f1.txt\nf2.txt\nf3.txt\n' | while read f; do
      >   fae "$f" set 'tagged=true' < /dev/null
      > done

   ``/dev/null`` is a special file that is always empty. The ``<``
   redirects the standard input of that one ``fae`` command, so ``set`` reads
   from ``/dev/null`` and not from the pipe that carries your list of files.
   It reads nothing, finishes at once, and then uses ``tagged=true`` from the
   command line. The pipe is untouched, so on each pass the loop's ``read``
   takes the next file name, and all three files are tagged.

**ingest** treats piped paths as paths you named, so a file that no plugin
handles is reported, just as if you had typed it. A ``.`` read from standard
input is a path, not the "everything here" shorthand ``.`` is when typed.

A file actually named ``-`` is written ``./-``.

Sharing a Repository
--------------------

By default a repository is private: only its owner can use it. To let a
POSIX group use it, record a sharing policy with
``fae share set <group>``, and check it with ``fae share status``.

A repository created with ``fae init`` in a directory prepared for sharing
(owned by the group, setgid, and group-writable) is shared from the start:

.. include:: ../api/snippets/set_get/test_43_1.rst

Who can read the metadata depends on how that directory was prepared, and
FAE refuses to record metadata for a file that fewer people can read than
can read the metadata. See :ref:`shared-metadata-visibility` for both, and
:doc:`sharing` for the full behavior, including what happens after a clone
and how to stop sharing.

Troubleshooting
---------------

``get`` Prints Nothing
^^^^^^^^^^^^^^^^^^^^^^

The file has no metadata, or not that key; ``get`` exits ``3``. Add ``-v`` to
be told which (see `Nothing Found`_).

``find`` Prints Files That Do Not Exist
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``find`` reads only ``.fae``, so it prints the paths of files that were
deleted or moved while no daemon was watching (see
`Files That Are Not on Disk`_). ``fae status`` lists them.

Only the First File Is Set in a Loop
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``set`` reads all of standard input when it is not a terminal, so in a
``while read`` loop the first ``set`` swallows the rest of the list. Pipe the
paths to ``fae - set`` instead (see `Using fae in Pipelines`_).

See Also
--------

* :doc:`../api/metadata_commands`: every metadata command, with full syntax
* :doc:`../api/find/index`: the query language
* :doc:`custom_plugins`: extracting metadata with ``ingest``
* :doc:`sharing`: sharing a repository with a group
* :doc:`status`: checking a repository
