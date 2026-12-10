.. _examples_set_get_group_42:

Links
=====

fae mimics \`find\` with no flags (-P): a symbolic link met during a walk is
listed and never descended, and a link named as the start point is not
followed. A symbolic link carries no metadata: naming one -- live, dangling, to
a file or a directory, inside the repository or out -- is refused before
anything is written, and so is a path that passes through a symlinked
directory. Hard links are separate names, each with its own record.

DESIGN DECISIONS:

- Every other link-following mode (find -L, -H) is out of scope
- Refusing a path through a link differs from find on purpose: fae's records
  are keyed by path, and accepting one created a second record for one file

- A refused command writes nothing, not even a mapping entry


.. _example_set_get_test_42_13:

fae l.txt ingest --dry-run
~~~~~~~~~~~~~~~~~~~~~~~~~~

No link case prints a traceback.

**Command:**

.. code-block:: console

   $ cd 'set_get_test' && fae l.txt ingest --dry-run </dev/null; echo "exit=$?"
   ERROR l.txt is a symbolic link to t.txt; fae keeps no metadata on links. Name the file it points to instead: t.txt
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_13``.

