.. _examples_rm_group_10:

Recursive remove
================

\`fae <dir> -r rm [KEY]\` acts on every TRACKED path at or below <dir>,
found in the mapping as \`get -r\` finds them: entries whose files are gone are
included, and no link is descended, because nothing is walked. With a key (one
per invocation), it is removed wherever it exists and the paths without it are
skipped and counted; it is an error only if no path had the key. Without a key
every metadata document under <dir> is removed -- the files are never touched --
after a confirmation on a terminal, which -y skips; scripts and pipes proceed.

Every rm key form works recursively: nested keys and array indices too. The
directory itself is at or below itself, so its own metadata is included. -y
comes before the key; after a key it is read as part of the key. With a key and
nothing tracked at or below <dir>, no path had the key: an error. Without a key
and nothing tracked, rm says so and succeeds.

DESIGN DECISIONS:

- Discovery from the mapping, like get -r
- One key per rm; removing several keys means one rm for each
- The whole-document form asks on a terminal and says the files are not touched
- With a key, paths lacking it are skipped and counted


.. _example_rm_test_10_1:

rm -r removes the key wherever it is under the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

a.txt, e/b.txt and the deleted gone.txt lose k; top.txt, outside d, keeps it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_1``.


.. _example_rm_test_10_1a:

... and counts the paths without it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

d/e/c.txt has no k: skipped and counted

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_1a``.


.. _example_rm_test_10_2:

a path left with no metadata is untracked
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

e/b.txt had only k

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_2``.


.. _example_rm_test_10_3:

rm -r of a key no path has is an error naming it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Nothing under d has nosuchkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_3``.


.. _example_rm_test_10_4:

rm -r -y removes every document under the directory, never a file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The files remain; top.txt keeps its document

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_4``.


.. _example_rm_test_10_5:

without -y and with stdin not a terminal, the removal proceeds
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Scripts and pipes are not asked

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_5``.


.. _example_rm_test_10_6:

on a terminal the removal is listed, asked and can be declined
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Answering n changes nothing

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_6``.


.. _example_rm_test_10_7:

rm -r on a symbolic link is refused, naming the link
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

dl -> d is a link: refused before anything is removed

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_7``.


.. _example_rm_test_10_9:

fae nosuch -r rm -y
~~~~~~~~~~~~~~~~~~~

No recursive rm prints a traceback.

**Remove metadata:**

.. code-block:: console

   $ cd 'rm_attr_test_dir' && fae nosuch -r rm -y </dev/null; echo "exit=$?"
   INFO Nothing is tracked at or below nosuch; nothing removed.
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_9``.


.. _example_rm_test_10_10:

rm -r removes a nested key and leaves its siblings
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

o.x goes from a.txt and m/b.txt; a.txt keeps o.y

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_10``.


.. _example_rm_test_10_10a:

... and counts the directory, which has no o.x, as skipped
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

n itself is at or below n and is tracked

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_10a``.


.. _example_rm_test_10_11:

rm -r removes an array element by index on every path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

a.txt's arr becomes [2,3]; m/b.txt's becomes []

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_11``.


.. _example_rm_test_10_12:

rm -r includes the directory's own metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

dk is set on n only; n is left with nothing and is untracked

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_12``.


.. _example_rm_test_10_13:

-y after a key is refused and nothing changes
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

-y must come before the key; after it, -y is read as part of the key

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_13``.


.. _example_rm_test_10_14:

from a subdirectory, . is that subdirectory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run in n/m: m/b.txt loses o; n/a.txt keeps it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_14``.


.. _example_rm_test_10_15:

a directory and a file in one recursive rm
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Both lose arr; m/b.txt is left with nothing and is untracked

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_15``.


.. _example_rm_test_10_16:

rm -r KEY with nothing tracked below is an error naming the key
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No path under empty/ had o

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_16``.


.. _example_rm_test_10_16a:

... and so is a directory that does not exist and was never tracked
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nosuch/ was never there

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_16a``.


.. _example_rm_test_10_17:

rm -r without keys and nothing tracked below says so
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Nothing to remove is not an error, but it is reported

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_17``.

