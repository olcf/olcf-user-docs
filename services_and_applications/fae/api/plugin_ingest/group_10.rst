.. _examples_plugin_ingest_group_10:

Plan claims
===========

A package laid out by a published format is a directory whose CONTENTS are
the signature. An ingest plan rule may carry \`contains\`, a list of base
names; it then applies to a directory only, and only when every name exists
directly inside it. A directory a rule gives \`plugins\` is CLAIMED: the
plugins run on the directory itself, the walk does not descend into it, and
nothing beneath it is offered to any rule or plugin. The plan's decision for
a directory comes before the plugins' own dir\_rules.

\`--dry-run\` lists each path inside a claimed directory that another rule
would have matched as shadowed, naming the rule it ignored; a real run never
looks inside a claim. A \`contains\` rule with \`ingest = false\` skips a
directory by what it holds.


.. _example_plugin_ingest_test_10_9:

a plan with claims
~~~~~~~~~~~~~~~~~~

A plan that claims directories runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/example2.toml'; echo "exit=$?"
   3 files matched for ingestion; 3 parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/Old/b.las using fae_las plugin
   Up to date, nothing written: 1 file (fae_las)
   Up to date, nothing written: 1 file (fae_pkg)
   Skipped, no plugin claims these extensions:
     (none)           1 file
     .csv             1 file
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_9``.


.. _example_plugin_ingest_test_10_9a:

a claim on a file-only plugin
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A claim naming a plugin without dir\_rules is a refusal, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae PaintRock_UAS ingest --plan 'plans/fileplug.toml'; echo "exit=$?"
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/PaintRock_UAS: rule 1 names fae_las, which does not declare dir_rules, so it cannot be used on a directory.
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_9a``.

