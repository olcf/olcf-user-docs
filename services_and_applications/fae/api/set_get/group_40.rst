.. _examples_set_get_group_40:

Paths from Standard Input
=========================

Tests '-' in the path position: the paths are read from standard input,
one per line, so the output of 'fae find' can be piped into get, set and rm.

DESIGN DECISIONS:

- '-' in the path position reads paths from stdin, one per line
- Blank lines are skipped; spaces are part of the name
- Paths from stdin are literal: \* ? and [ are not wildcards
- '-' mixes with typed paths, and -r applies to each path read
- No paths on stdin: a warning on stderr, nothing changes, exit 0
  (get keeps exit 3, its existing 'nothing found')

- '-' when stdin is a terminal (nothing piped in) is refused at once with
  how to use it, exit 1, instead of waiting for typed input

- With '-', stdin carries the paths, so set needs its metadata as an
  argument; 'fae - set' alone is an error

- Without '-', set reads a JSON document from stdin exactly as before

This lets fae take part in ordinary Unix pipelines:
fae . -r find 'QUERY' | fae - set KEY=VALUE


.. _example_set_get_test_40_1:

Pipe find into set
~~~~~~~~~~~~~~~~~~

Every file find matches gets the key; paths go through stdin

**Set metadata:**

.. code-block:: console

   $ fae stdin -r find '.status == "failed"' | fae - set retry=true

**Get metadata:**

.. code-block:: console

   $ printf 'stdin/a b.txt\nstdin/c.txt\n' | fae - get --paths retry
   [
       {
           "stdin/a b.txt": true
       },
       {
           "stdin/c.txt": true
       }
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_1``.


.. _example_set_get_test_40_2:

Files find did not match are untouched
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The piped set only reaches the paths it was given

**Get metadata:**

.. code-block:: console

   $ fae stdin/d.txt get retry; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_2``.


.. _example_set_get_test_40_3:

A name with a space is one path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Only the line ending is removed; the space is part of the name

**Get metadata:**

.. code-block:: console

   $ printf 'stdin/a b.txt\n' | fae - get status
   "failed"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_3``.


.. _example_set_get_test_40_4:

Wildcards from stdin are literal
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A file named star\*.txt is set, as a name rather than a pattern

**Set metadata:**

.. code-block:: console

   $ printf 'stdin/star*.txt\n' | fae - set lit=1

**Get metadata:**

.. code-block:: console

   $ fae 'stdin/star*.txt' get lit
   1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_4``.


.. _example_set_get_test_40_5:

A literal name does not match other files
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

starX.txt would match star\*.txt as a pattern; it must be untouched

**Get metadata:**

.. code-block:: console

   $ fae stdin/starX.txt get lit; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_5``.


.. _example_set_get_test_40_6:

Typed paths and stdin paths mix
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae stdin/c.txt - set uses both the typed path and the piped one

**Set metadata:**

.. code-block:: console

   $ printf 'stdin/d.txt\n' | fae stdin/c.txt - set mix=1

**Get metadata:**

.. code-block:: console

   $ printf 'stdin/c.txt\nstdin/d.txt\n' | fae - get --paths mix
   [
       {
           "stdin/c.txt": 1
       },
       {
           "stdin/d.txt": 1
       }
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_6``.


.. _example_set_get_test_40_7:

No paths on stdin is a warning, not an error
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Nothing to do: a warning on stderr and exit 0

**Set metadata:**

.. code-block:: console

   $ printf '' | fae - set k=v; echo "exit=$?"
   WARNING no paths on standard input; nothing to do
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_7``.


.. _example_set_get_test_40_8:

fae - set needs its metadata as an argument
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With -, stdin carries the paths, so set without metadata is refused

**Command:**

.. code-block:: console

   $ printf 'stdin/c.txt\n' | fae - set; echo "exit=$?"
   ERROR Metadata arguments are missing.
     With `-`, standard input supplies the paths, so give the metadata on the command line:
     fae - set KEY=VALUE
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_8``.


.. _example_set_get_test_40_9:

Pipe paths into rm
~~~~~~~~~~~~~~~~~~

fae - rm removes the key from each piped path

**Remove metadata:**

.. code-block:: console

   $ printf 'stdin/c.txt\n' | fae - rm mix

**Get metadata:**

.. code-block:: console

   $ fae stdin/c.txt get mix; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_9``.


.. _example_set_get_test_40_10:

-r applies to each piped path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A piped directory is recursed, exactly as if it were typed

**Set metadata:**

.. code-block:: console

   $ printf 'stdin/deep\n' | fae - -r set rr=1

**Get metadata:**

.. code-block:: console

   $ fae stdin/deep/inner.txt get rr
   1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_10``.


.. _example_set_get_test_40_11:

get with no piped paths still exits 3
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

get keeps its existing answer to 'nothing found'

**Get metadata:**

.. code-block:: console

   $ printf '' | fae - get k; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_11``.


.. _example_set_get_test_40_12:

Without -, set still reads a JSON document from stdin
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The existing stdin document form is unchanged

**Command:**

.. code-block:: console

   $ echo '{"doc": 1}' | fae stdin/c.txt set

**Get metadata:**

.. code-block:: console

   $ fae stdin/c.txt get doc
   1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_12``.


.. _example_set_get_test_40_13:

\- at a terminal, with nothing piped in, is refused at once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run at a prompt with nothing piped in, fae - get does not sit waiting for input: it says how - is used and exits 1

**Get metadata:**

.. code-block:: console

   $ fae - get status; echo "exit=$?"
   ERROR `-` reads paths from standard input, one per line; pipe them in,
     e.g. `fae . find '...' | fae - set KEY=VALUE`.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_40_13``.

