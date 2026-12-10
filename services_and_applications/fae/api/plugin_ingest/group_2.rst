.. _examples_plugin_ingest_group_2:

Ingest through a plugin
=======================

\`fae <path> ingest\` reads a file that fae itself does not understand and
stores what a plugin makes of it. The plugin is chosen by the file's
extension unless --use names one, and --from redirects the reading: extract
from THAT file, attach the result to <path>. --use may also name the version
it expects as a PEP 440 specifier (\`--use 'fae\_testplug>=1.0'\`); one version
is installed per repository, so this only checks: when the installed version
does not satisfy it the run is refused before any plugin starts, naming the
version that is there, and the command exits non-zero.

Every assertion here goes through a real installed plugin and then reads the
result back with \`get\`, because a plugin that ran and a plugin whose output
was stored are different claims, and only the second one matters.

What is stored is the plugin's document at the TOP LEVEL, exactly as if the
keys had been set by hand -- an extracted value is read back as <key>. Which
plugin, at which version, produced them is fae's own record, not the user's
document: \`get --all\` shows it as "ingest": ["fae\_testplug 0.1.0"].
Group 4 covers what that record is for.


.. _example_plugin_ingest_test_2_3:

An extracted value is stored at the top level
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/sample.tlog get temperature
   "300"


.. _example_plugin_ingest_test_2_4:

Every extracted key is stored
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/sample.tlog get run_id
   "alpha"


.. _example_plugin_ingest_test_2_5:

The plugin's own fields are stored
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/sample.tlog get source
   "test-plugin"


.. _example_plugin_ingest_test_2_7:

--use stores what the plugin produced
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/explicit.tlog get temperature
   "400"


.. _example_plugin_ingest_test_2_7a:

An unsatisfied --use specifier exits non-zero
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae ./pinned.tlog ingest --use 'fae_testplug>=1.0'; echo "exit=$?"
   0 files matched for ingestion; 0 parallel ingestion workers; execution mode: one-shot.
   ERROR repo/pinned.tlog: fae_testplug 0.1.0 is installed in repo; --use asked for fae_testplug>=1.0.
     Install the version asked for there: cd repo && fae plugin install <path>
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1


.. _example_plugin_ingest_test_2_7d:

A refused run stores nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/pinned.tlog get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_2_7e:

A satisfied --use specifier ingests as usual
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/pinned.tlog get temperature
   "500"


.. _example_plugin_ingest_test_2_9:

An unrecognised file gains no metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/note.txt get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_2_10:

--from attaches the source's metadata to the target
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/target.bin get origin
   "lab7"


.. _example_plugin_ingest_test_2_11:

--from leaves the source itself untouched
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/source.tlog get; echo "exit=$?"
   exit=3

