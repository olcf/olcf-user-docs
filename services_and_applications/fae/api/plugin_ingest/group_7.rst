.. _examples_plugin_ingest_group_7:

Plugins that describe a whole subtree
=====================================

A plugin's contract is one target in, one JSON document out, and the document
lands on that target. A plugin that claims a directory therefore describes
the DIRECTORY, and nothing it knows about the files inside can be stored on
them -- yet for a package laid out by a published format that is exactly the
knowledge worth having: a camera frame's position comes from the flight log
beside it, the plot it imaged from the boundary file two folders over.

\`"output": "subtree"\` lets the answer to one directory be one record per
path beneath it, printed as JSON Lines: \`{"path": ".", "metadata": {...}}\`
for the directory itself, \`{"path": "cam0/f1.jpg", "metadata": {...}}\` for
a file, \`{"path": ..., "error": "..."}\` for a path the plugin could not
describe. Every record is an ordinary ingest target: the same ownership,
version and --force rules apply to each path on its own; a path outside the
directory, or one fae cannot carry metadata for, is refused on its own; a
plugin that exits non-zero writes nothing at all.

The plugin here misbehaves on demand -- a marker file in the directory makes
it name a path outside, name one twice, crash after printing, or print a plain
object -- so each refusal has its own assertion.


.. _example_plugin_ingest_test_7_2:

The directory's record lands on the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg get kind
   "package"


.. _example_plugin_ingest_test_7_2a:

A file's record lands on the file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg/cam0/f1.jpg get role
   "jpg"


.. _example_plugin_ingest_test_7_2d:

A record two levels down lands too
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg/cam0/f2.jpg get role
   "jpg"


.. _example_plugin_ingest_test_7_3b:

The path of an error record gains no metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/pkg/bad.kml get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_7_3c:

Refused records beside written ones still exit 0
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ cd 'repo' && fae pkg ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/pkg/bad.kml: no Placemark elements (record 4 from fae_subtree)
   Up to date, nothing written: 5 files (fae_subtree)
   exit=0


.. _example_plugin_ingest_test_7_4b:

... and the path it named gains nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/outside.txt get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_7_4c:

... while the directory's own record is written
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/esc get kind
   "package"


.. _example_plugin_ingest_test_7_4d:

One refused record among written ones exits 0
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ cd 'repo' && fae esc ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/esc/../outside.txt: is outside the directory (record 4 from fae_subtree)
   Up to date, nothing written: 3 files (fae_subtree)
   exit=0


.. _example_plugin_ingest_test_7_4e:

... and the rest of the package is written
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/dotfae get kind
   "package"


.. _example_plugin_ingest_test_7_5a:

... and keeps its first record
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/dup/1_CampaignSummary.csv get role
   "csv"


.. _example_plugin_ingest_test_7_6:

A plugin that exits non-zero fails the run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ cd 'repo' && fae crash ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/crash (plugin fae_subtree): Plugin fae_subtree failed: boom
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1


.. _example_plugin_ingest_test_7_6a:

A plain object from a subtree plugin fails the run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ cd 'repo' && fae obj ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/obj: line 1 is not a record (record 1 from fae_subtree)
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1


.. _example_plugin_ingest_test_7_6c:

... and nothing it printed was stored: the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/crash get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_7_6d:

... nor a file
~~~~~~~~~~~~~~

**Command:**

.. code-block:: console

   $ fae repo/crash/1_CampaignSummary.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_7_9c:

The hand-set value survives
~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg/cam0/f3.jpg get role
   "mine"


.. _example_plugin_ingest_test_7_9d:

--force replaces it with the plugin's value
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg/cam0/f3.jpg get role
   "jpg"


.. _example_plugin_ingest_test_7_13:

A crashing subtree plugin
~~~~~~~~~~~~~~~~~~~~~~~~~

A plugin that exits non-zero after printing records must fail without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae crash ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/crash (plugin fae_subtree): Plugin fae_subtree failed: boom
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_13``.


.. _example_plugin_ingest_test_7_13a:

A record outside the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A record naming a path outside the directory must be refused without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae esc ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/esc/../outside.txt: is outside the directory (record 4 from fae_subtree)
   Up to date, nothing written: 3 files (fae_subtree)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_13a``.


.. _example_plugin_ingest_test_7_13b:

A plain object instead of records
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A subtree plugin printing one object must be refused without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae obj ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/obj: line 1 is not a record (record 1 from fae_subtree)
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_13b``.


.. _example_plugin_ingest_test_7_14:

A one-document directory plugin still lands on the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/plain2 get flavour
   "plain"

