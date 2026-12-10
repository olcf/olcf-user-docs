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

