.. _examples_plugin_ingest_group_6:

Datasets claimed by their contents
==================================

A plugin claims a directory as ONE dataset -- ingested whole, its contents
never offered individually -- by the directory's name or suffix (run01.bp,
OUTPUT). A package laid out by a published format has neither: it is a
folder with any name whose CONTENTS are the signature. \`dir\_rules\`
therefore also accepts \`contains\`: a list of base names, every one of
which must exist directly inside the directory for the plugin to claim it.

The claim is decided from the directory's own listing, the same way however
the directory is reached: named on the command line, swept by \`fae .
ingest\`, met by \`-r\`, or read through \`--from\`. Among claims,
\`contains\` is the most specific: it beats a name rule, which beats an
extension rule, which beats the '\*' wildcard; among several satisfied
\`contains\` lists the longest wins, then the first plugin by name, and an
equal-length tie is reported as an ambiguity.

A directory holding only some of the names is not claimed: it is descended
into as any ordinary directory is, and its files are offered one by one.


.. _example_plugin_ingest_test_6_3a:

The dataset's document lands on the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/surveys/PR get kind
   "package"


.. _example_plugin_ingest_test_6_3b:

The plugin was handed the directory itself
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/surveys/PR get target_is_dir
   true


.. _example_plugin_ingest_test_6_4:

Nothing inside the dataset is offered on its own
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/surveys/PR/Data/a.txt get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_6_5a:

A partial match gains no metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/surveys/partial get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_6_9a:

--from attaches the dataset's document to the file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/target.bin get kind
   "package"


.. _example_plugin_ingest_test_6_10a:

... and the claim is stored
~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/sets/S1 get marker
   "datadir"


.. _example_plugin_ingest_test_6_15:

--use on a dataset directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A plugin with dir\_rules may be named with --use on a directory; no traceback either way.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae surveys/PR ingest --use fae_dataset; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   Up to date, nothing written: 1 file (fae_dataset)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_15``.

