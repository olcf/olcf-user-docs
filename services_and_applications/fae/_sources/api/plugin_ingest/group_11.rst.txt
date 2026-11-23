.. _examples_plugin_ingest_group_11:

Plan scopes
===========

A package laid out by a published format has the same inner layout wherever
it sits. A \`[[scope]]\` names such directories (\`match\`, optionally
\`contains\`) and carries \`[[scope.rule]]\` entries whose patterns are
relative to THE SCOPE DIRECTORY. A path belongs to its nearest scope; the
rules that apply to it are the plan's top-level rules, then the nearest
scope's rules, a later rule winning per key.

A scope directory a rule claims is an error for that directory, because
every rule inside it would be shadowed; one a plugin's own dir\_rules would
claim is a scope, not a dataset. Scopes nest one level in this version.


.. _example_plugin_ingest_test_11_1:

... in the package
~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Surveys/PR/

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_1``.


.. _example_plugin_ingest_test_11_1a:

... by a scope rule
~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: scope

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_1a``.


.. _example_plugin_ingest_test_11_1b:

... through its NEAREST scope
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Surveys/PR/archive/old/

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_1b``.


.. _example_plugin_ingest_test_11_1c:

... and goes to fae\_las
~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_las

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_1c``.


.. _example_plugin_ingest_test_11_2:

dtm.tiff was read by fae\_geotiff
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_geotiff 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_2``.


.. _example_plugin_ingest_test_11_2a:

... and not automatically
~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: automatic

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_2a``.


.. _example_plugin_ingest_test_11_3:

... naming the line
~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: claims.toml:6

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_3``.


.. _example_plugin_ingest_test_11_3a:

... naming the file
~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: nested.toml

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_3a``.


.. _example_plugin_ingest_test_11_3b:

... naming the line
~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: empty\_scope.toml:3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_3b``.


.. _example_plugin_ingest_test_11_4:

... and the rule
~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: rule 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_4``.


.. _example_plugin_ingest_test_11_4a:

... the directory is not ingested as a package
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

11.4a ... the directory is not ingested as a package

**Command:**

.. code-block:: console

   $ fae repo/Surveys/PR get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_11_4b:

... and a .las outside it is still ingested
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_las 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_4b``.


.. _example_plugin_ingest_test_11_5:

Inside a scope a plugin would claim, the scope's rules apply
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_lidar

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_5``.


.. _example_plugin_ingest_test_11_5a:

... and the claiming plugin never runs
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_byname

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_5a``.


.. _example_plugin_ingest_test_11_6:

... not as a scope rule
~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: scope

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_6``.


.. _example_plugin_ingest_test_11_6a:

... naming the scope and the rule
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: scope 1 rule 2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_6a``.


.. _example_plugin_ingest_test_11_6b:

... and nothing beneath it is visited
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: b.las

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_6b``.


.. _example_plugin_ingest_test_11_6c:

The real run counts the skip against the scope rule
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Skipped by the plan: 1 path (scope 1 rule 2)

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_6c``.


.. _example_plugin_ingest_test_11_7:

The dry run routes through a scope
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: scope 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_7``.


.. _example_plugin_ingest_test_11_7a:

Worker processes route the same as the inline run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal:   Surveys/PR/1\_CampaignSummary.csv                            no plugin    no rule, no automatic match

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_7a``.


.. _example_plugin_ingest_test_11_8:

a plan with scopes
~~~~~~~~~~~~~~~~~~

A plan with scopes runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/example3.toml'; echo "exit=$?"
   5 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   INFO .las is claimed by fae_las and fae_lidar; chose fae_las (first by name). Name one explicitly with --use.
   Up to date, nothing written: 1 file (fae_geotiff)
   Up to date, nothing written: 2 files (fae_las)
   Up to date, nothing written: 2 files (fae_lidar)
   Skipped, no plugin claims these extensions:
     .csv             4 files
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_8``.


.. _example_plugin_ingest_test_11_8a:

a claimed scope
~~~~~~~~~~~~~~~

A scope directory a rule claims is an error, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae . -r ingest --plan 'plans/claimed_scope.toml'; echo "exit=$?"
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/Surveys/PR: scope 1 and rule 1 both apply to this directory, and a scope cannot be claimed: every rule inside it would be shadowed.
   INFO .las is claimed by fae_las and fae_lidar; chose fae_las (first by name). Name one explicitly with --use.
   Up to date, nothing written: 2 files (fae_las)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_8a``.

