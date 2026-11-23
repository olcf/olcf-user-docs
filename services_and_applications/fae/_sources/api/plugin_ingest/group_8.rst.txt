.. _examples_plugin_ingest_group_8:

A plugin's share of the CPU budget
==================================

FAE\_CONCURRENCY bounds how many plugin processes fae runs at once. It says
nothing about what each process does inside, and a plugin that describes a
whole package has real work to parallelise -- if it starts its own pool of
M workers while fae runs N plugins, the node runs N x M processes nobody
asked for.

FAE\_CONCURRENCY stays the one budget. Every plugin process is told its share
in FAE\_PLUGIN\_WORKERS: 1 for an ordinary run, which takes one slot as it
always has; the whole budget for a run of a plugin declaring
\`"parallel": true\` in its plugin.json, which fae then runs ALONE, after the
ordinary runs, so two such plugins never share the node. A parallel plugin
must be a subtree plugin -- one run per package is the only shape where
taking every slot makes sense -- and a plugin uses at most its share, one
native thread per worker.


.. _example_plugin_ingest_test_8_1:

A parallel subtree plugin installs
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Installed plugin fae\_parallel

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_1``.


.. _example_plugin_ingest_test_8_1a:

parallel without output: subtree is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: parallel

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_1a``.


.. _example_plugin_ingest_test_8_1b:

... naming what it needs
~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: subtree

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_1b``.


.. _example_plugin_ingest_test_8_1c:

... and is not installed
~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_badparallel

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_1c``.


.. _example_plugin_ingest_test_8_2:

A parallel plugin is handed the whole budget
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

8.2 A parallel plugin is handed the whole budget

**Get metadata:**

.. code-block:: console

   $ fae repo/pkgA get workers
   "3"


.. _example_plugin_ingest_test_8_3:

An ordinary subtree plugin is handed one worker
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

8.3 An ordinary subtree plugin is handed one worker

**Get metadata:**

.. code-block:: console

   $ fae repo/one get workers
   "1"


.. _example_plugin_ingest_test_8_4:

An ordinary document plugin is handed one worker
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

8.4 An ordinary document plugin is handed one worker

**Get metadata:**

.. code-block:: console

   $ fae repo/doc get workers
   "1"


.. _example_plugin_ingest_test_8_5:

Two parallel runs never overlap
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: 0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_5``.


.. _example_plugin_ingest_test_8_5a:

... and both ran
~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: 2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_5a``.


.. _example_plugin_ingest_test_8_6:

The announcement says how many run alone
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: 2 datasets run alone with FAE\_PLUGIN\_WORKERS=2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_6``.


.. _example_plugin_ingest_test_8_7:

A parallel plugin under a small budget
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

FAE\_CONCURRENCY=1 must still run a parallel plugin, with FAE\_PLUGIN\_WORKERS=1.

**Command:**

.. code-block:: console

   $ cd 'repo' && FAE_CONCURRENCY=1 fae pkgB ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot; 1 dataset run alone with FAE_PLUGIN_WORKERS=1.
   Files and Directories Ingested:
   - repo/pkgB using fae_parallel plugin
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_8_7``.

