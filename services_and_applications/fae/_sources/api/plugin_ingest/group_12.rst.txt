.. _examples_plugin_ingest_group_12:

Plan from and to
================

A rule reads \`from\` paths and adds the metadata \`to\` paths: extract
metadata from these files or directories, use the plugin, and add it to
those. \`<name>\` in \`from\` captures what \`\*\` would match, and \`to\` is
one path with the captures substituted, relative to the working directory
(or the scope directory inside a scope). Without \`to\` the metadata is
added to the path it was read from, as every rule did before.

A \`to\` naming a path that does not exist adds nothing for that source,
and says so. A path some rule adds to is not also read on its own. A source
given \`to\` is still an ordinary path of the walk, read on its own by
whatever claims it. Several sources adding to one target are an error
unless the rule says \`many = true\`.


.. _example_plugin_ingest_test_12_1:

... for bam\_1
~~~~~~~~~~~~~~

Checked: test\_output\_contains: to B/bam\_1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_1``.


.. _example_plugin_ingest_test_12_1a:

... naming the target
~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: B/bam\_3.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_1a``.


.. _example_plugin_ingest_test_12_1b:

... of foo\_1
~~~~~~~~~~~~~

Checked: test\_output\_contains: from A/foo\_1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_1b``.


.. _example_plugin_ingest_test_12_1c:

foo\_1 is still read on its own
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: automatic

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_1c``.


.. _example_plugin_ingest_test_12_1d:

bam\_7, which nothing adds to, is read on its own
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: automatic

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_1d``.


.. _example_plugin_ingest_test_12_2:

The report counts the missing target
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: No target: 1 path (rule 1)

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_2``.


.. _example_plugin_ingest_test_12_2a:

bam\_1 was written once, by fae\_text, and not read on its own
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_text 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_2a``.


.. _example_plugin_ingest_test_12_3:

{n} is an alternation, not a capture: nothing is paired
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: to B/

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_3``.


.. _example_plugin_ingest_test_12_3a:

... naming the line
~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: twocaps.toml:4

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_3a``.


.. _example_plugin_ingest_test_12_4:

... naming the line
~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: uncaptured.toml:6

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_4``.


.. _example_plugin_ingest_test_12_5:

... naming the file
~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: noplugins.toml

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_5``.


.. _example_plugin_ingest_test_12_5a:

to with ingest = false is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: ingest = false

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_5a``.


.. _example_plugin_ingest_test_12_5b:

... pointing at from
~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: from

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_5b``.


.. _example_plugin_ingest_test_12_6:

... and the fix
~~~~~~~~~~~~~~~

Checked: test\_output\_contains: many = true

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_6``.


.. _example_plugin_ingest_test_12_6a:

... and nothing from the sources is written
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

12.6a ... and nothing from the sources is written

**Get metadata:**

.. code-block:: console

   $ fae repo/C/all.txt get origin
   "all"


.. _example_plugin_ingest_test_12_7:

... and the plugin
~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_text

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_7``.


.. _example_plugin_ingest_test_12_8:

A scoped to resolves against the scope directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: to runs/r1/out/x.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_8``.


.. _example_plugin_ingest_test_12_8a:

... and the target carries the source's metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

12.8a ... and the target carries the source's metadata

**Get metadata:**

.. code-block:: console

   $ fae repo/runs/r1/out/x.txt get origin
   "in_x"


.. _example_plugin_ingest_test_12_9:

The dry run resolves targets
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: to B/bam\_1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_9``.


.. _example_plugin_ingest_test_12_9a:

Worker processes resolve the same as the inline run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal:   A/foo\_1.txt        fae\_text   automatic

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_9a``.


.. _example_plugin_ingest_test_12_10:

a plan with to
~~~~~~~~~~~~~~

A plan adding one file's metadata to another runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/example4.toml'; echo "exit=$?"
   9 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/B/bam_1.txt using fae_text plugin
   - repo/B/bam_2.txt using fae_text plugin
   - repo/runs/r1/out/x.txt using fae_text plugin
   Up to date, nothing written: 6 files (fae_text)
   No target: 1 path (rule 1)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_10``.


.. _example_plugin_ingest_test_12_10a:

several sources
~~~~~~~~~~~~~~~

Several sources adding to one target are an error, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/several.toml'; echo "exit=$?"
   8 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   ERROR C/all.txt: rule 1: 3 sources add to it (A/foo_1.txt, A/foo_2.txt, A/foo_3.txt); say many = true to merge them.
   Files and Directories Ingested:
   - repo/B/bam_1.txt using fae_text plugin
   - repo/B/bam_2.txt using fae_text plugin
   Up to date, nothing written: 6 files (fae_text)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_12_10a``.

