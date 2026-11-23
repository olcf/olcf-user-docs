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


.. _example_plugin_ingest_test_10_1:

... as a claim
~~~~~~~~~~~~~~

Checked: test\_output\_contains: claims

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_1``.


.. _example_plugin_ingest_test_10_1a:

... naming the rule it ignored
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: rule 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_1a``.


.. _example_plugin_ingest_test_10_1b:

... and the partial directory is not claimed
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: Partial\_UAS

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_1b``.


.. _example_plugin_ingest_test_10_2:

A .las outside the claim goes to fae\_las
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_las 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_2``.


.. _example_plugin_ingest_test_10_2a:

The report never mentions the shadowed file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: a.las

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_2a``.


.. _example_plugin_ingest_test_10_3:

A named directory the plan claims is planned for its plugin
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: PaintRock\_UAS  <-  fae\_pkg

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_3``.


.. _example_plugin_ingest_test_10_4:

The plan's claim beats a plugin's own dir\_rules
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: PaintRock\_UAS  <-  fae\_pkg

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_4``.


.. _example_plugin_ingest_test_10_4a:

... so the name-rule plugin does not run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_byname

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_4a``.


.. _example_plugin_ingest_test_10_5:

... and the rule
~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: rule 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_5``.


.. _example_plugin_ingest_test_10_6:

A contains name with a slash is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: slash.toml:5

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_6``.


.. _example_plugin_ingest_test_10_6a:

An empty contains list is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: empty.toml:5

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_6a``.


.. _example_plugin_ingest_test_10_7:

... and its files are never offered
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: b.las

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_7``.


.. _example_plugin_ingest_test_10_7a:

The skip is counted against its rule
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Skipped by the plan

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_7a``.


.. _example_plugin_ingest_test_10_8:

The dry run reports the claim
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: claims

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_8``.


.. _example_plugin_ingest_test_10_8a:

Worker processes route the same as the inline run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal:   Old/SKIPME                         no plugin  no rule, no automatic match

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_10_8a``.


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

