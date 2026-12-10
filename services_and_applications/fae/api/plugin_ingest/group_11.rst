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


.. _example_plugin_ingest_test_11_4a:

... the directory is not ingested as a package
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/Surveys/PR get; echo "exit=$?"
   exit=3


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

