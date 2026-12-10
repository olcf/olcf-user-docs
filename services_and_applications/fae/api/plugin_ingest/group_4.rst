.. _examples_plugin_ingest_group_4:

Provenance and re-ingest
========================

ingest stores a plugin's keys at the TOP LEVEL of the document, exactly as if
they had been set by hand. Which plugin, at which version, produced them is
fae's own record, not the user's metadata: the file's FAE record names the
plugin version (\`get --all\` shows "ingest": ["fae\_testplug 0.1.0"]), and
.fae/ingest/registry.json says once per plugin version which keys it
provides.

THE RECORD IS FOR RE-INGESTING. Re-ingesting REPLACES the keys the plugin
provides and REMOVES the ones it provided before and no longer emits;
everything else in the document -- keys set by hand -- is left alone. A
file whose document the plugin reproduces exactly is left alone entirely:
nothing is rewritten, and the report counts it as up to date.
Plugins are installed per repository, so the recorded version can only
differ from the installed one after a newer plugin was installed here.
Re-ingesting is allowed when the installed plugin is compatible: the same
version or the same major version. A different major version is refused for
that file, since that is what a plugin author bumps the major for, unless
--upgrade says to replace it anyway.


.. _example_plugin_ingest_test_4_3:

The document is at the top level
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/run.tlog get temperature
   "300"


.. _example_plugin_ingest_test_4_5:

A re-ingest stores the new value
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/run.tlog get temperature
   "301"


.. _example_plugin_ingest_test_4_7:

Hand-set keys outside the plugin survive
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/run.tlog get owner
   "me"


.. _example_plugin_ingest_test_4_13:

The new output is stored
~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/run.tlog get temperature
   "302"


.. _example_plugin_ingest_test_4_14:

A major bump on the only file exits non-zero
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae ./run.tlog ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/run.tlog: stored metadata came from fae_testplug 0.2.0; installed is 1.0.0.
     Re-run with --upgrade to replace it, or install fae_testplug 0.x.
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1


.. _example_plugin_ingest_test_4_18:

The refused file keeps its metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/run.tlog get temperature
   "302"


.. _example_plugin_ingest_test_4_23:

--upgrade stores the new output
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/run.tlog get temperature
   "303"


.. _example_plugin_ingest_test_4_25:

Two --from inputs: keys only the earlier names survive
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/target.bin get only_a
   "yes"

