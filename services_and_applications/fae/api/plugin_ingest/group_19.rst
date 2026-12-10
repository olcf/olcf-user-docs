.. _examples_plugin_ingest_group_19:

Quickstart
==========

.. note::

   This group was skipped in the latest suite run. These are previously captured results.

The Quickstart walk-through, run as written: fae init; author,
conditions.temperature and tags set on water.nw and read back; the NWChem
plugin (fae\_nwchem) installed from a local copy and listed; water.nw
ingested, its plugin metadata stored under nwchem beside the keys set by
hand; every file ingested with -r; the two find queries; find piped into
get; and fae status on the repository.

DESIGN DECISIONS:

- Plugin metadata lands under the plugin's own key (nwchem); keys set by
  hand are kept

- find prints results in the order files were first given metadata
  (water.nw, then methane.nw); get given several paths prints them sorted
  by path, so find | fae - get lists methane.nw first

- The daemon is not used: fae status reports it STOPPED here


.. _example_plugin_ingest_test_19_1:

fae init creates a repository and prints nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run in the project directory, fae init makes the .fae directory

**Command:**

.. code-block:: console

   $ fae init

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_1``.


.. _example_plugin_ingest_test_19_2:

set attaches metadata, one key per command
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A string, a nested number and a list, then the whole document

**Set metadata:**

.. code-block:: console

   $ fae water.nw set 'author="Jane Doe"'

**Set metadata:**

.. code-block:: console

   $ fae water.nw set 'conditions.temperature=300'

**Set metadata:**

.. code-block:: console

   $ fae water.nw set 'tags=["water", "benchmark"]'

**Command:**

.. code-block:: console

   $ fae water.nw get
   {
       "author": "Jane Doe",
       "conditions": {
           "temperature": 300
       },
       "tags": [
           "water",
           "benchmark"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_2``.


.. _example_plugin_ingest_test_19_3:

get with a key prints only that value
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

author, then the nested conditions.temperature

**Get metadata:**

.. code-block:: console

   $ fae water.nw get author
   "Jane Doe"

**Get metadata:**

.. code-block:: console

   $ fae water.nw get conditions.temperature
   300

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_3``.


.. _example_plugin_ingest_test_19_4:

get -v says why nothing was printed
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A key that is not there: nothing on stdout, a reason on stderr with -v

**Get metadata:**

.. code-block:: console

   $ fae water.nw get -v missing
   ERROR water.nw: key '.missing' not found

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_4``.


.. _example_plugin_ingest_test_19_5:

Install a plugin from a local copy
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae plugin install installs the NWChem plugin into this repository

**Command:**

.. code-block:: console

   $ fae plugin install ../nwchem
   fae_nwchem: unverifiable: plugin.json declares no remote
   Installed plugin fae_nwchem   0.0.1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_5``.


.. _example_plugin_ingest_test_19_6:

List the installed plugins
~~~~~~~~~~~~~~~~~~~~~~~~~~

fae plugin ls shows fae\_nwchem and that its environment is ready

**Command:**

.. code-block:: console

   $ fae plugin ls
   Plugins:
    - fae_nwchem : 0.0.1   environment: ok   trust: trusted   3d4f934d9806

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_6``.


.. _example_plugin_ingest_test_19_7:

ingest runs the plugin for the file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae finds the plugin that handles .nw files and runs it on water.nw

**Command:**

.. code-block:: console

   $ fae water.nw ingest
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: warm fork.
   Files and Directories Ingested:
   - water.nw using fae_nwchem plugin

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_7``.


.. _example_plugin_ingest_test_19_8:

Plugin metadata is stored under the plugin's key
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The plugin wrote nwchem.method.primary; the key set by hand is kept

**Get metadata:**

.. code-block:: console

   $ fae water.nw get nwchem.method.primary
   "dft"

**Get metadata:**

.. code-block:: console

   $ fae water.nw get author
   "Jane Doe"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_8``.


.. _example_plugin_ingest_test_19_9:

-r ingests every file under the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae . -r ingest runs the plugin on methane.nw as well

**Command:**

.. code-block:: console

   $ fae . -r ingest
   2 files matched for ingestion; 2 parallel ingestion workers; execution mode: warm fork.
   Files and Directories Ingested:
   - methane.nw using fae_nwchem plugin
   - water.nw using fae_nwchem plugin

**Get metadata:**

.. code-block:: console

   $ fae methane.nw get nwchem.method.primary
   "scf"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_9``.


.. _example_plugin_ingest_test_19_10:

find prints the files whose metadata matches
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Only methane.nw is an SCF calculation

**Find files:**

.. code-block:: console

   $ fae . -r find 'nwchem.method.primary == "scf"'
   methane.nw

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_10``.


.. _example_plugin_ingest_test_19_11:

find combines conditions with and
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

water.nw is DFT and was set to 300, above 250

**Find files:**

.. code-block:: console

   $ fae . -r find 'nwchem.method.primary == "dft" and conditions.temperature > 250'
   water.nw

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_11``.


.. _example_plugin_ingest_test_19_12:

find piped into get, with - as the path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Both files run an energy task; get reads their paths from stdin and prints each title

**Get metadata:**

.. code-block:: console

   $ fae . -r find 'nwchem.tasks[].operation == "energy"' | fae - get nwchem.title
   [
       {
           "methane.nw": "Methane SCF energy"
       },
       {
           "water.nw": "Water DFT energy"
       }
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_12``.


.. _example_plugin_ingest_test_19_13:

fae status summarizes the repository
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Where it is, how it is shared, the daemon, and the two tracked files

**Command:**

.. code-block:: console

   $ fae status
   Repository
       <project>
   Sharing
       declared   private
       effective  you only           in sync
   Daemon Service Health (<host>)
       STOPPED
   Metadata
       2 tracked, 2 present
   Cache
       absent — run `fae cache build` to create it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_13``.

