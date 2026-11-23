Tab Completion
==============

FAE's tab completion knows your metadata. Press :kbd:`Tab` and it offers the
keys that exist in your repository, the operators that fit where you are in a
query, and the values those keys actually hold, in ``bash`` and ``zsh``,
whether or not you quote the query.

How the cache works, and tested examples: :doc:`../api/completion/index`.
Building the cache: :ref:`cmd-fae-cache`.

.. Example output on this page is verified by hand (the candidates offered,
   not the shell's layout); pending test-suite snippets.

.. code-block:: console

   $ fae . find .<Tab>
   ."my key"     .comment      .experiment   .people[]     .status       .tags[]       .validated
   $ fae . find .experiment.temperature <Tab>
   >=   <=   <    ==   !=   >    and  or
   $ fae . find .status == <Tab>
   done     failed   running

What Completes Where
--------------------

.. list-table::
   :header-rows: 1
   :widths: 34 66

   * - You have typed
     - Tab offers
   * - ``fae``
     - Commands (``status``, ``init``, ``share``, ``cache``, ...), flags and
       the files and directories here.
   * - ``fae -`` and a space
     - The commands that read paths from standard input: ``set``, ``get``,
       ``rm``, ``find``, ``ingest`` (see :ref:`pipelines`), plus flags and
       more paths. ``edit`` is not offered.
   * - ``fae <path>``
     - What you can do to it: ``set``, ``get``, ``rm``, ``edit``, ``find``,
       ``ingest``, plus flags and more paths.
   * - ``fae <path> get`` / ``rm``
     - Metadata keys.
   * - ``fae <path> set``
     - Metadata keys, then ``=``, then the values that key holds. Also
       ``.json`` files in the current directory, for setting a whole
       document from a file.
   * - ``fae <path> set <key>+=``
     - The values found in that list.
   * - ``fae <path> find``
     - The query, piece by piece: a key or ``(``, then an operator, then a
       value, then ``and``, ``or`` or ``)``.
   * - ``fae <path> <command> -``
     - That command's flags, for example ``--private`` for ``find`` and
       ``--force``, ``--use`` or ``--dry-run`` for ``ingest``.
   * - ``fae cache``, ``fae share``, ``fae subrepo``, ...
     - Their subcommands and options, for example ``build``, ``status`` and
       ``clear`` for ``cache``.

Setting It Up
-------------

``fae setup`` adds one line to your shell's startup file: ``~/.bashrc`` for
bash, ``~/.zshrc`` for zsh. Open a new shell (or ``source`` the file) and
completion works.

* The file for your login shell is created if it does not exist. The other
  supported shell gets the line too, if its startup file already exists.
* Running ``fae setup`` again does not add a second copy.
* The line is a small stub. Nothing runs when your shell starts; FAE is only
  called the first time you press :kbd:`Tab` on a ``fae`` command, so shell
  startup stays fast.
* Only bash and zsh are supported. For other shells, such as fish, ``fae
  setup`` says that it has no completion for them.

**The line names the fae that ran fae setup, by its full path**, for example
``/home/bob/fae-venv/bin/fae``. That is what lets completion work in a shell
where FAE's virtual environment is not activated. It also means:

* If you move, delete or rebuild that environment, Tab stops working, even
  though ``fae`` itself still runs from the new one: zsh says the path is
  missing, and bash offers nothing. Run ``fae setup`` again from the new
  installation.
* Running ``fae setup`` from a different installation adds another line
  rather than replacing the old one. The last line in the file is the one
  that is used.
* On a cluster, your startup file is usually shared by every machine, but
  that path may not exist on all of them, for example when FAE is installed
  on a node-local disk or a filesystem some nodes do not mount. On a machine
  where it does not exist, Tab does not work, even if a ``fae`` on your
  ``PATH`` does. Where it does exist, Tab uses that installation even if
  your ``PATH`` finds a different one. Install FAE at a path every machine
  you complete on can reach, such as your home directory (see :doc:`hpc`).

To remove completion, delete every ``_fae_completion`` line from the startup
file.

Keys
----

Keys are offered **one segment at a time** and start with a dot. Type the
dot, then :kbd:`Tab`:

.. code-block:: console

   $ fae . find .exp<Tab>
   $ fae . find .experiment.<Tab>
   $ fae . find .experiment.temperature

A key that has children stays open so you can keep going; a key with no
children is finished, and the next :kbd:`Tab` moves on to the operators.

**Lists** are offered with ``[]`` attached, so you can continue into their
elements. If you type an index yourself, completion keeps it:

.. code-block:: console

   $ fae . find .peo<Tab>
   $ fae . find .people[].<Tab>
   .people[].name   .people[].role

**Keys with spaces or other special characters** are offered in quoted form,
ready to use. Typing the start of the bare name is enough. Unquoted, the
quotes and the space are escaped for the shell; inside a quoted query, they
are written as they are:

.. code-block:: console

   $ fae . find .my<Tab>
   $ fae . find .\"my\ key\"

   $ fae . find '.my<Tab>
   $ fae . find '."my key"

Values
------

After an operator in ``find``, or after ``=`` in ``set``, completion offers
the values that key holds across the repository:

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Kind of value
     - What is offered
   * - Text
     - The first 20 different strings seen: ``done``, ``failed``,
       ``running``. A string with spaces is offered in double quotes,
       ready to use.
   * - Numbers
     - The smallest and largest values seen, as a guide to the range:
       ``275``, ``450.5``.
   * - ``true`` / ``false``
     - Both, as soon as either has been seen.
   * - ``null``
     - ``null``, once it has been seen.
   * - Objects and lists
     - ``{}`` and ``[]``.

``>``, ``<``, ``>=`` and ``<=`` offer only numbers. A text value that would
otherwise read as a number or a keyword is offered with quotes.

**Not every string is offered.** Completion remembers at most 20 different
strings for each key, the first 20 it sees. It also leaves out a string
longer than 32 characters, or one that contains a quote, a backslash or a
control character, since a query cannot spell those. When it has left any
out, the listing ends with a note that is shown but never inserted:

.. code-block:: text

   more values exist; only the first 20 are cached for completion

or, if none of the strings it kept matches what you have typed,
``no cached match; more values exist than are cached for completion``. The
value you want may still be in your metadata: type it in full.

.. code-block:: console

   $ fae . find .experiment.temperature > <Tab>
   275    450.5
   $ fae run1.h5 set .status=<Tab>
   done     failed   running
   $ fae run1.h5 set tags+=<Tab>
   calibrated   raw

Quoted or Unquoted, Both Work
-----------------------------

Completion gives the same suggestions whether or not the query is in quotes.

**Unquoted**, it inserts the backslashes your shell needs, so the command
runs as written:

.. code-block:: console

   $ fae . find .experiment.temperature <Tab>
   $ fae . find .experiment.temperature \>= 300

**Inside quotes**, it completes the current word and leaves the quote open,
so you can keep typing the rest of the query:

.. code-block:: console

   $ fae . find '.status == d<Tab>
   $ fae . find '.status == done

Parentheses work in both forms, and completion keeps track of how many are
open, so ``)`` is offered only when one needs closing.

Zsh Shows Suggestions in Groups
-------------------------------

In zsh, suggestions are grouped under headings: *commands*, *metadata
commands*, *flags*, *paths*, *metadata keys*, *separator* (the ``=`` in
``set``), *comparison operators*, *logical operators*, *parentheses*, *value
range (min/max)*, *known values*, *boolean*, *null* and *container* (``{}``
and ``[]``). Notes such as "more values exist" are shown below the groups.
If you have set a ``format`` style for zsh completion, your style is used
for the headings.

Keeping Suggestions Up to Date
------------------------------

Keys and values are remembered as metadata is written with ``set`` or
``ingest``, so new ones are offered straight away. They are **not**
forgotten when you remove metadata: a key you deleted with ``rm``, or a
value no file holds any more, is still offered until you rebuild:

.. code-block:: console

   $ fae cache build tab-completion

Run ``fae cache build`` after removing metadata to stop offering keys and
values that no file holds. ``fae cache status`` cannot always tell you when
this is needed: it never reports stale values, and it reports stale keys only
when the find cache is up to date, which any change to metadata undoes.

Which Repository's Keys You Get
-------------------------------

Completion uses the repository you are working in, the one containing your
current directory, not the one named on the command line. ``cd`` into a
repository before completing in it.

From a parent repository, keys from its recorded subrepositories are offered
too (see :doc:`subrepos`). Adding ``--private`` to ``find`` also includes
your own unrecorded subrepositories. A subrepository's keys are recorded only
in that subrepository, so they never show up in a parent that does not
record it.

Outside any repository there are no keys or values to offer.

Troubleshooting
---------------

Tab Offers Nothing
^^^^^^^^^^^^^^^^^^

* **No new shell since** ``fae setup``. Open one, or ``source`` the startup
  file.
* **The installation that ran** ``fae setup`` **has moved or been rebuilt.**
  Run ``fae setup`` again from the new one (see `Setting It Up`_).
* **On a cluster node where that installation's path does not exist.**
  Install FAE at a path every machine can reach.
* **Outside a repository,** or in a repository with no metadata yet, there
  are no keys or values to offer. ``cd`` into the repository first (see
  `Which Repository's Keys You Get`_).
* **Another shell.** Only bash and zsh are supported.

Completion never fails a command: if something goes wrong while completing,
it offers nothing.

Removed Keys or Values Are Still Offered
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Run ``fae cache build tab-completion`` (see `Keeping Suggestions Up to
Date`_).

Limitations
-----------

* ``ingest --use`` does not complete plugin names.
* Paths are completed from the files on disk, so files that have been moved
  or deleted are not offered, even if they still have metadata.
* Completion never fails a command. If something goes wrong while
  completing, it offers nothing.

See Also
--------

* :doc:`../api/completion/index`: how the cache works, and tested examples
* :ref:`cmd-fae-cache`: building and checking the cache
* :doc:`../api/find/index`: the query syntax being completed
* :doc:`hpc`: installing FAE where every node can reach it
