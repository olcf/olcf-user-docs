.. _examples_plugin_ingest_group_3:

Ingest with no usable plugin
============================

Ingest depends on something outside fae to do the reading, so most of what
can go wrong is a plugin being absent, being wrong about a file, or failing
while it runs. None of those are fae failing, and none should reach the user
as a stack trace -- the repository is fine, one file could not be read.

These are the paths a user actually hits: pointing ingest at a format
nothing handles, naming a plugin that is not installed, and a plugin that
runs and dies.


.. _example_plugin_ingest_test_3_1:

A failing plugin is reported against its file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: crash.bad

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_1``.


.. _example_plugin_ingest_test_3_2:

The failing plugin is named
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_badplug

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_2``.


.. _example_plugin_ingest_test_3_3:

The plugin's own message is shown
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: boom

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_3``.


.. _example_plugin_ingest_test_3_4:

Plugin failure
~~~~~~~~~~~~~~

A plugin that exits nonzero must be reported without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./crash.bad ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/crash.bad (plugin fae_badplug): Plugin fae_badplug failed: boom
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_4``.


.. _example_plugin_ingest_test_3_5:

Unknown plugin named with --use
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Naming a plugin that is not installed must be refused without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae ./sample.tlog ingest --use fae-does-not-exist; echo "exit=$?"
   ERROR --use 'fae-does-not-exist': '-does-not-exist' is not a PEP 440 version specifier. Expected a plugin name, optionally followed by a PEP 440 version specifier such as fae_lammps~=1.4.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_3_5``.

