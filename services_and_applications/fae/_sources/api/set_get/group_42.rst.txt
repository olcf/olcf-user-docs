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


.. _example_set_get_test_42_1:

set on a symlink is refused, naming it and its target
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A symbolic link carries no metadata

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_1``.


.. _example_set_get_test_42_1a:

... and writes nothing
~~~~~~~~~~~~~~~~~~~~~~

No mapping entry is left for the refused path

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_1a``.


.. _example_set_get_test_42_1b:

get on a symlink is refused the same way
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Reading a symlink's metadata is refused, naming its target

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_1b``.


.. _example_set_get_test_42_2:

set on a dangling symlink is refused and writes nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Naming a dangling symlink is refused before anything is written

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_2``.


.. _example_set_get_test_42_3:

set on a symlink to a directory is refused and writes nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Naming a symlink to a directory is refused before anything is written

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_3``.


.. _example_set_get_test_42_4:

set on a symlink out of the repository is refused and writes nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Naming a symlink out of the repository is refused before anything is written

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_4``.


.. _example_set_get_test_42_5:

a path through a directory link is refused, naming the real path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

dl/x.txt (dl -> d) would be a second record for d/x.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_5``.


.. _example_set_get_test_42_5a:

get through a directory link is refused the same way
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Reads through a link are refused as writes are

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_5a``.


.. _example_set_get_test_42_5b:

a directory link named with a trailing slash is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae drops the trailing slash, so dl/ names the link dl itself, and a link is refused

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_5b``.


.. _example_set_get_test_42_6:

a recursive set tags the real files
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae . -r set exits 0 and t.txt and d/x.txt carry rk

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_6``.


.. _example_set_get_test_42_6a:

... and writes nothing through or for a link
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No mapping entry under loop/, outd/, dl/ or sub/dl/, and none for a link

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_6a``.


.. _example_set_get_test_42_6b:

... and lists the links it did not go through
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The report names every link passed

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_6b``.


.. _example_set_get_test_42_7:

a link inside the walked directory is not descended
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae sub -r set: sub/dl -> ../d is listed, d/x.txt does not get sk

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_7``.


.. _example_set_get_test_42_8:

find -r and get -r list real paths only
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The real files carry rk; nothing through or for a link is reported

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_8``.


.. _example_set_get_test_42_9:

edit on a symlink is refused cleanly and writes nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No traceback, no mapping entry

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_9``.


.. _example_set_get_test_42_10:

ingest on a symlink is refused, no traceback
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A symbolic link is refused by ingest as by set

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_10``.


.. _example_set_get_test_42_11:

a hard link is its own record
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Setting a key on h.txt leaves t.txt's document unchanged

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_11``.


.. _example_set_get_test_42_12:

status reports no orphaned and no damaged metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Nothing a refusal or a walk left behind

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_42_12``.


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

