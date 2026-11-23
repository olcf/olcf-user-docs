.. _examples_tracebacks_group_1:

Action Traceback Regressions
============================

Direct share, edit, and ingest commands must never print a Python traceback.


.. _example_tracebacks_test_T01:

Share status
~~~~~~~~~~~~

Private-repository share status is a successful inspection command.

**Command:**

.. code-block:: console

   $ cd 'actions' && fae share status; echo "exit=$?"
   Share policy
       declared     private
       effective    you only (in sync)
       tree         unreachable behind an owner-only .fae
       exposed      none
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T01``.


.. _example_tracebacks_test_T02:

Share set (bare)
~~~~~~~~~~~~~~~~

Enforcing a private policy converges the tree without a traceback.

**Command:**

.. code-block:: console

   $ cd 'actions' && fae share set; echo "exit=$?"
   policy:  private
   tree:    29 closed to the group
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T02``.


.. _example_tracebacks_test_T05:

Edit outside repository
~~~~~~~~~~~~~~~~~~~~~~~

Edit must reject an outside path without leaking EditException.

**Command:**

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae 'outside/outside.txt' edit; echo "exit=$?"
   ERROR File is not in a fae repo outside/outside.txt
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T05``.


.. _example_tracebacks_test_T06:

Unavailable editor
~~~~~~~~~~~~~~~~~~

A missing editor must be described without leaking EditException.

**Command:**

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=definitely-not-an-editor fae ./tracked.txt edit; echo "exit=$?"
   ERROR Editor 'definitely-not-an-editor' not found or is not executable. Environment variables can be used to specify a valid editor, e.g. export FAE_REPO_EDITOR=not_an_editor
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T06``.


.. _example_tracebacks_test_T07:

Unknown ingestion plugin
~~~~~~~~~~~~~~~~~~~~~~~~

An explicit unknown plugin must produce a concise diagnostic.

**Command:**

.. code-block:: console

   $ cd 'actions' && fae ./untracked.txt ingest --use definitely-not-installed; echo "exit=$?"
   ERROR --use 'definitely-not-installed': '-not-installed' is not a PEP 440 version specifier. Expected a plugin name, optionally followed by a PEP 440 version specifier such as fae_lammps~=1.4.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T07``.


.. _example_tracebacks_test_T08:

Ingest outside repository
~~~~~~~~~~~~~~~~~~~~~~~~~

Ingest must reject an outside target without leaking IngestException.

**Command:**

.. code-block:: console

   $ cd 'actions' && fae 'outside/outside.txt' ingest --use working; echo "exit=$?"
   ERROR Ingest failure, File is not in a fae repo outside/outside.txt
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T08``.


.. _example_tracebacks_test_T23:

Edit unmapped file
~~~~~~~~~~~~~~~~~~

A single unmapped path is given an empty document and edited, without a traceback.

**Command:**

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae ./untracked.txt edit; echo "exit=$?"
   INFO actions/untracked.txt: no metadata yet; created an empty document
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T23``.


.. _example_tracebacks_test_T23b:

Edit mixed tracked and unmapped
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Among several paths an unmapped one is skipped with a warning, not a traceback.

**Command:**

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae ./tracked.txt ./untracked3.txt edit; echo "exit=$?"
   WARNING actions/untracked3.txt: not tracked (no metadata to edit); skipping
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T23b``.


.. _example_tracebacks_test_T23c:

Edit several unmapped
~~~~~~~~~~~~~~~~~~~~~

Several unmapped paths and nothing else is a clean refusal.

**Command:**

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae ./u1.txt ./u2.txt edit; echo "exit=$?"
   WARNING actions/u1.txt: not tracked (no metadata to edit); skipping
   WARNING actions/u2.txt: not tracked (no metadata to edit); skipping
   ERROR Nothing to edit: none of the given paths has metadata.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T23c``.


.. _example_tracebacks_test_T23d:

Edit a nested repository root
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A nested repository root is edited as an entry in its parent.

**Command:**

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae ./child edit; echo "exit=$?"
   INFO actions/child: no metadata yet; created an empty document
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T23d``.


.. _example_tracebacks_test_T23e:

Edit the repository you are standing in
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The outermost root has nowhere to go; naming it is a clean refusal.

**Command:**

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae . edit; echo "exit=$?"
   ERROR actions is a repository root; it has no metadata of its own.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T23e``.


.. _example_tracebacks_test_T24:

Ingest unmapped target
~~~~~~~~~~~~~~~~~~~~~~

An unmapped target is given metadata and ingested into, not refused.

**Command:**

.. code-block:: console

   $ cd 'actions' && fae ./untracked2.txt ingest --use working; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   Files and Directories Ingested:
   - actions/untracked2.txt using working plugin
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T24``.


.. _example_tracebacks_test_T24b:

Ingest tracked its target
~~~~~~~~~~~~~~~~~~~~~~~~~

The target is tracked afterwards, so the ingest actually landed.

**Get metadata:**

.. code-block:: console

   $ cd 'actions' && fae mapping get ./untracked2.txt; echo "exit=$?"
   00000000-0000-4000-8000-000000000001
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T24b``.


.. _example_tracebacks_test_T25:

Ingest inference failure with --from
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

An unmatched --from input must be a warning, not PluginManagerInferenceRuntimeException.

**Command:**

.. code-block:: console

   $ cd 'actions' && fae ./tracked.txt ingest --from ./source.unknown; echo "exit=$?"
   WARNING ./source.unknown: no ingest plugin in actions matches this input.
     Name one explicitly with --use <plugin>, or see `fae plugin ls`.
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T25``.


.. _example_tracebacks_test_T25b:

Unmatched --from input is warned about
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The warning names the input no plugin matched

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T25b``.


.. _example_tracebacks_test_T31:

Editor exec-format failure
~~~~~~~~~~~~~~~~~~~~~~~~~~

An editor launch failure must be translated from OSError.

**Command:**

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR='bad-editor' fae ./tracked.txt edit; echo "exit=$?"
   ERROR The editor could not be started: bad-editor
     [Errno 8] Exec format error: 'bad-editor'
     fae takes the editor from $FAE_REPO_EDITOR, $VISUAL or
     $EDITOR. No metadata was changed.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T31``.

