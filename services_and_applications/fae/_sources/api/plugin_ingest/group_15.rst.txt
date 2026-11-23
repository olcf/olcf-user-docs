.. _examples_plugin_ingest_group_15:

Plugin parameters and inputs
============================

A plugin may declare \`parameters\`, a JSON Schema for an object of plain
settings, and \`inputs\`, the named files it reads and never writes. fae
validates the values it is given against the declaration and checks every
input exists BEFORE ANY PLUGIN RUNS: an unknown name, a value the schema
refuses, a required parameter or input not supplied, or an input that does
not exist is a refusal, never passed through.

The plugin receives the values as arguments after the target path,
\`--param NAME=VALUE\` and \`--input NAME=PATH\` (the path made absolute), in
name order; a warm-fork child receives the same argv. A plugin that
declares neither is invoked exactly as today. \`fae <path> ingest --use P
--param NAME=VALUE --input NAME=PATH\` supplies them from the command line.


.. _example_plugin_ingest_test_15_1:

... and is listed
~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_args

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_1``.


.. _example_plugin_ingest_test_15_1a:

... saying why
~~~~~~~~~~~~~~

Checked: test\_output\_contains: enum

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_1a``.


.. _example_plugin_ingest_test_15_1b:

An inputs entry with an unknown key is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: requried

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_1b``.


.. _example_plugin_ingest_test_15_2:

... and an input as an absolute path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

15.2 ... and an input as an absolute path

**Get metadata:**

.. code-block:: console

   $ fae repo/a.arg get inputs.geoid_grid
   "repo/grids/g.tif"


.. _example_plugin_ingest_test_15_3:

... and nothing is written
~~~~~~~~~~~~~~~~~~~~~~~~~~

15.3 ... and nothing is written

**Command:**

.. code-block:: console

   $ fae repo/b.arg get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_15_3a:

... and nothing is written
~~~~~~~~~~~~~~~~~~~~~~~~~~

15.3a ... and nothing is written

**Command:**

.. code-block:: console

   $ fae repo/b.arg get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_15_3b:

... and nothing is written
~~~~~~~~~~~~~~~~~~~~~~~~~~

15.3b ... and nothing is written

**Command:**

.. code-block:: console

   $ fae repo/b.arg get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_15_3c:

... and nothing is written
~~~~~~~~~~~~~~~~~~~~~~~~~~

15.3c ... and nothing is written

**Command:**

.. code-block:: console

   $ fae repo/b.arg get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_15_3d:

A required parameter not supplied is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: needs parameter 'dem'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_3d``.


.. _example_plugin_ingest_test_15_4:

... and nothing is written
~~~~~~~~~~~~~~~~~~~~~~~~~~

15.4 ... and nothing is written

**Command:**

.. code-block:: console

   $ fae repo/c.txt get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_15_4a:

Without flags it runs exactly as before
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

15.4a Without flags it runs exactly as before

**Get metadata:**

.. code-block:: console

   $ fae repo/c.txt get temperature
   "1"


.. _example_plugin_ingest_test_15_5:

--param without --use is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: \\-\\-use

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_5``.


.. _example_plugin_ingest_test_15_5a:

--param beside --plan is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: \\-\\-plan

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_5a``.


.. _example_plugin_ingest_test_15_6:

... and the input
~~~~~~~~~~~~~~~~~

15.6 ... and the input

**Get metadata:**

.. code-block:: console

   $ fae repo/d.fork get inputs.geoid_grid
   "repo/grids/g.tif"


.. _example_plugin_ingest_test_15_7:

... and nothing is written
~~~~~~~~~~~~~~~~~~~~~~~~~~

15.7 ... and nothing is written

**Command:**

.. code-block:: console

   $ fae repo/e.arg get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_15_8:

parameters and inputs
~~~~~~~~~~~~~~~~~~~~~

A run handing over parameters and inputs finishes without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae a.arg ingest --use fae_args --param dem=uav --input geoid_grid=grids/g.tif; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   Files and Directories Ingested:
   - repo/a.arg using fae_args plugin
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_8``.


.. _example_plugin_ingest_test_15_8a:

a refused parameter
~~~~~~~~~~~~~~~~~~~

A refused parameter is a sentence, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae a.arg ingest --use fae_args --param dem=foo --input geoid_grid=grids/g.tif; echo "exit=$?"
   ERROR fae_args: parameter dem: 'foo' is not one of ['uav', '3dep'].
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_8a``.

