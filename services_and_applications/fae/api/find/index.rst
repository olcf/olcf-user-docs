``find``
========

``find`` prints the paths whose metadata matches a query. Introduced in
:doc:`../../user_guide/basic_usage`. The examples in the final appendix come from the
test suite.

.. Output on this page not taken from a test is verified by hand against the release these docs describe; pending
   test-suite snippets.

Syntax
------

.. code-block:: console

   $ fae <path>... [-r] find [--private] '<query>'
   $ fae - find '<query>'

**Where it looks.** Without ``-r``, ``find`` tests only the paths you give.
``.`` is the exception: it stands for the entries directly inside the current
directory. Any other directory is tested as an entry itself. With ``-r``,
everything at or below each path is searched. ``-r`` goes before ``find``.

**What it prints.** One path per line, relative to the directory you ran it
from, so the output can be piped to ``fae - get``, ``fae - set`` and the
others (see :ref:`pipelines`). Paths are printed whether or not the file is
on disk: ``find`` reads only ``.fae``.

**In what order.** The order in which FAE tracks the paths, which is not
alphabetical. In a small repository, that is the order the files were first
given metadata. It is the same every time for the same repository and query,
whether or not the find cache is used, but can change as the repository
grows. Pipe through ``sort`` for alphabetical order.

Options
-------

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - Option
     - Effect
   * - ``--private``
     - Also search subrepositories only you can read. Without it, the
       results are the ones anyone with this checkout would get (see
       :doc:`../../user_guide/subrepos`).

Query Syntax
------------

Quoting the query is recommended but not required. Tab completion of keys,
operators and values works either way (see :doc:`../../user_guide/completion`).

An unquoted query is read by your shell first, so characters the shell treats
specially must be escaped with a backslash: ``>`` and ``<`` (otherwise the
shell redirects to or from a file), parentheses, and the double quotes around
string values. These two commands are equivalent:

.. code-block:: console

   $ fae . -r find '.status == "done" and .count > 10'
   $ fae . -r find .status == \"done\" and .count \> 10

``[``, ``]`` and ``*`` are also special to the shell, so escape or quote any
query that contains them.

The leading dot is optional: ``status`` and ``.status`` are the same key.

Values
^^^^^^

Values are written as in JSON: ``"done"``, ``10``, ``2.5``, ``true``,
``false``, ``null``. As with ``set``, a plain word is read as a string, so
``.status == done`` is the same as ``.status == "done"``. Quote strings that
contain spaces or could be read as something else.

Types matter. The number ``21`` equals ``21.0``, but not the string ``"21"``,
and ``.count > "10"`` matches no number. Use the same type for a key across
files (see :doc:`../../user_guide/basic_usage`).

Comparison Operators
^^^^^^^^^^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 30 50

   * - Operator
     - Description
     - Example
   * - ``==``
     - Equal to
     - ``.status == "complete"``
   * - ``!=``
     - Not equal to
     - ``.status != "failed"``
   * - ``<``
     - Less than
     - ``.temperature < 300``
   * - ``<=``
     - Less than or equal
     - ``.temperature <= 300``
   * - ``>``
     - Greater than
     - ``.temperature > 273.15``
   * - ``>=``
     - Greater than or equal
     - ``.count >= 10``

Logical Operators
^^^^^^^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 30 50

   * - Operator
     - Description
     - Example
   * - ``and``
     - Logical AND
     - ``.temp > 300 and .pressure < 100``
   * - ``or``
     - Logical OR
     - ``.status == "pass" or .status == "skip"``

``and`` binds more tightly than ``or``: ``A or B and C`` means ``A or (B and
C)``. Use parentheses to say otherwise. There is no ``not``; it is read as
part of a key, and the error message says so in confusing terms.

Testing Whether a Key Exists
^^^^^^^^^^^^^^^^^^^^^^^^^^^^

A key on its own, with no comparison, matches every path that **has** the
key, **whatever its value**, including ``false``, ``null``, an empty list and
an empty object:

.. code-block:: console

   $ fae . -r find 'temperature'

This differs from jq, where ``select(.status)`` drops ``false`` and ``null``.

Missing Keys
^^^^^^^^^^^^

How a comparison treats a path that lacks the key depends on the operator and
on the value it compares with. In this example, four files have ``status``
set to ``"done"``, ``"failed"``, ``false`` and ``null``, and a fifth has no
``status``:

.. list-table::
   :header-rows: 1
   :widths: 45 55

   * - Query
     - Matches the file without ``status``?
   * - ``.status != "failed"``
     - **yes**
   * - ``.status < "m"``, ``.status <= true``
     - **yes**
   * - ``.status == "done"``, ``.status > "a"``, ``.status >= false``
     - no
   * - ``.count != 5``, ``.count < 10`` (any comparison with a number)
     - no
   * - ``.status == null``
     - no; only the file whose ``status`` is ``null``
   * - ``.status != null``
     - no

So ``!=`` against a string, and ``<`` or ``<=`` against a string or boolean,
also select the paths that lack the key. To select only paths that have the
key, add an existence test:

.. code-block:: console

   $ fae . -r find '.status and .status != "failed"'

Selecting paths that *lack* a key ("not tagged yet") cannot be expressed in
a query. :doc:`../../user_guide/publishing` shows how to list them by
comparing ``get`` and ``find`` output.

Key Access Notation
^^^^^^^^^^^^^^^^^^^

**Dot notation** for nested keys:

.. code-block:: console

   $ fae . -r find '.experiment.parameters.temperature > 300'
   $ fae . -r find .experiment.parameters.temperature \> 300

**Keys with special characters** such as ``-`` are written in double quotes,
as in jq:

.. code-block:: console

   $ fae . -r find '."special-key" == "value"'
   $ fae . -r find .\"special-key\" == \"value\"

**Array indices** use brackets:

.. code-block:: console

   $ fae . -r find '.measurements[0] > 10'
   $ fae . -r find .measurements\[0\] \> 10

Arrays
^^^^^^

A plain path steps through objects only. To look inside an array you must
say so:

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Query
     - Matches
   * - ``a.b == 1``
     - ``{"a": {"b": 1}}``, but **not** ``{"a": [{"b": 1}]}``
   * - ``a[].b == 1``
     - any element of the array ``a`` whose ``b`` is 1
   * - ``a[0].b == 1``
     - only the first element (``[-1]`` is the last)
   * - ``a[][].b == 1``
     - an array of arrays: each ``[]`` descends one level

A path that ends at an array still matches: ``tags`` matches a file whose
``tags`` key holds a list.

**Named bindings** tie several conditions to the *same* array element. With
plain ``[]``, each condition may be satisfied by a different element. Here
``items`` is ``[{"color": "red", "size": 10}, {"color": "blue", "size": 20}]``:
one item is red and another has size 20, so plain ``[]`` matches:

.. include:: ../snippets/find/test_17_12.rst

With a binding, the same item must be both, and none is, so nothing matches:

.. include:: ../snippets/find/test_17_11.rst

A binding name is any identifier (``p``, ``x``, ``person``). Using different
names, such as ``[x]`` and ``[y]``, lets the conditions match different
elements.

.. Array and binding rules are asserted by fae_test_suite/tests/find test
   groups 15 (indexes), 17 (named bindings) and 27 (plain paths stop at
   arrays; one [] per level). The quoting, escaping and quoted-key examples
   are verified by hand; the old bracket form .["special-key"] fails with
   "Invalid query syntax".

Parentheses for Grouping
^^^^^^^^^^^^^^^^^^^^^^^^

Use parentheses to control evaluation order:

.. code-block:: console

   $ fae . -r find '(.temp > 300 and .pressure < 100) or .override == true'
   $ fae . -r find \( .temp \> 300 and .pressure \< 100 \) or .override == true

Performance Considerations
--------------------------

``find`` searches the stored metadata and never reads your data files, so it
works whether or not the files are present. For large repositories:

1. Search from the most specific directory you can rather than the
   repository root.
2. Build the find cache, below.
3. Ship a dataset's ``.fae`` directory separately from its data, so others
   can search it before downloading anything.

.. _find-cache:

The Find Cache
^^^^^^^^^^^^^^

The find cache lets ``find`` skip metadata that cannot possibly match a
query, which saves most of the reading on a large repository. It only ever
affects speed, never results:

* **It is built only when you ask.** No other command builds or updates it.
* **Any change to metadata makes it stale** until you rebuild it.
* **A stale or missing cache is simply not used.** ``find`` falls back to
  reading all the metadata, and returns exactly what it would have returned
  with a fresh cache.

So it pays off for repositories that are searched often and changed rarely,
such as a published dataset: rebuild it after a batch of changes.

.. code-block:: console

   $ fae cache build              # build or rebuild it
   $ fae cache status             # fresh or stale, and why; changes nothing
   $ fae cache clear              # remove it
   $ fae cache get [GROUP]        # show the key groups it built

``fae cache status`` checks the cache against every metadata file:

.. code-block:: console

   $ fae cache status

   Find cache
       state          stale
       changed        1 added
       ...
                      run `fae cache build` to rebuild it

``fae status`` also reports when the cache is stale. The same commands manage
the tab-completion cache (see :doc:`../../user_guide/completion`), which grows
as you set keys and is pruned only by ``fae cache build``. Each of ``build``,
``status`` and ``clear`` acts on both caches, or on one if you add ``find`` or
``tab-completion`` (``fae cache build find``).

To turn the cache off, set ``find_cache.enabled`` to ``false`` or
``FAE_FIND_CACHE=0`` (see :ref:`settings-precedence`).

.. The find cache section is asserted by fae/tests/test_find_cache_staleness.py
   (writes, new and deleted files, git-style recreate and mapping changes make
   it stale; reads do not; status verifies), test_find_cache_equivalence.py
   (cached and uncached results agree exactly; the cache narrows the corpus;
   FAE_FIND_CACHE=0 disables it) and fae_test_suite/tests/find group 27.
   The sample output is verified by hand.

Exit Status
-----------

.. list-table::
   :header-rows: 1
   :widths: 10 90

   * - Code
     - Meaning
   * - ``0``
     - The search ran, whether or not anything matched; a search that
       matches nothing prints nothing.
   * - ``1``
     - The query cannot be parsed, or the path is not in a repository.
   * - ``2``
     - The command line could not be parsed, for example ``-r`` after
       ``find``.
   * - ``65``
     - Results were printed, but metadata that could not be read was
       skipped. The results are usable but may be incomplete; run
       ``fae status``.

A query that cannot be parsed:

.. include:: ../snippets/find/test_T12F.rst

See :ref:`exit-codes` for the codes shared by all commands.

See :ref:`appendix_find` for the complete test cases.
