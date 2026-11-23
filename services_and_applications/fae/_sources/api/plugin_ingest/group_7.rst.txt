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


.. _example_plugin_ingest_test_7_1:

A plugin with output: subtree installs
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Installed plugin fae\_subtree

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_1``.


.. _example_plugin_ingest_test_7_1a:

A subtree plugin with file\_rules is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: dir\_rules

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_1a``.


.. _example_plugin_ingest_test_7_1b:

The installed plugin is listed
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_subtree

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_1b``.


.. _example_plugin_ingest_test_7_1c:

... and is not installed
~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_badsubtree

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_1c``.


.. _example_plugin_ingest_test_7_2:

The directory's record lands on the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.2 The directory's record lands on the directory

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg get kind
   "package"


.. _example_plugin_ingest_test_7_2a:

A file's record lands on the file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.2a A file's record lands on the file

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg/cam0/f1.jpg get role
   "jpg"


.. _example_plugin_ingest_test_7_2b:

Exactly one line per record: the directory and four files
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: 5

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_2b``.


.. _example_plugin_ingest_test_7_2c:

A file's FAE record names the plugin and its version
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: fae\_subtree 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_2c``.


.. _example_plugin_ingest_test_7_2d:

A record two levels down lands too
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.2d A record two levels down lands too

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg/cam0/f2.jpg get role
   "jpg"


.. _example_plugin_ingest_test_7_3:

An error record is reported for its path
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: bad.kml

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_3``.


.. _example_plugin_ingest_test_7_3a:

... with the plugin's reason
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: no Placemark elements

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_3a``.


.. _example_plugin_ingest_test_7_3b:

The path of an error record gains no metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.3b The path of an error record gains no metadata

**Command:**

.. code-block:: console

   $ fae repo/pkg/bad.kml get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_7_3c:

Refused records beside written ones still exit 0
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 0

**Command:**

.. code-block:: console

   $ cd 'repo' && fae pkg ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/pkg/bad.kml: no Placemark elements (record 4 from fae_subtree)
   Up to date, nothing written: 5 files (fae_subtree)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_3c``.


.. _example_plugin_ingest_test_7_4:

A record outside the directory is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: outside

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_4``.


.. _example_plugin_ingest_test_7_4a:

A record under .fae is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: .fae

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_4a``.


.. _example_plugin_ingest_test_7_4b:

... and the path it named gains nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.4b ... and the path it named gains nothing

**Command:**

.. code-block:: console

   $ fae repo/outside.txt get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_7_4c:

... while the directory's own record is written
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.4c ... while the directory's own record is written

**Get metadata:**

.. code-block:: console

   $ fae repo/esc get kind
   "package"


.. _example_plugin_ingest_test_7_4d:

One refused record among written ones exits 0
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 0

**Command:**

.. code-block:: console

   $ cd 'repo' && fae esc ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/esc/../outside.txt: is outside the directory (record 4 from fae_subtree)
   Up to date, nothing written: 3 files (fae_subtree)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_4d``.


.. _example_plugin_ingest_test_7_4e:

... and the rest of the package is written
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.4e ... and the rest of the package is written

**Get metadata:**

.. code-block:: console

   $ fae repo/dotfae get kind
   "package"


.. _example_plugin_ingest_test_7_5:

A path named twice is refused the second time
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: twice

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_5``.


.. _example_plugin_ingest_test_7_5a:

... and keeps its first record
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.5a ... and keeps its first record

**Get metadata:**

.. code-block:: console

   $ fae repo/dup/1_CampaignSummary.csv get role
   "csv"


.. _example_plugin_ingest_test_7_6:

A plugin that exits non-zero fails the run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 1

**Command:**

.. code-block:: console

   $ cd 'repo' && fae crash ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/crash (plugin fae_subtree): Plugin fae_subtree failed: boom
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_6``.


.. _example_plugin_ingest_test_7_6a:

A plain object from a subtree plugin fails the run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 1

**Command:**

.. code-block:: console

   $ cd 'repo' && fae obj ingest; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/obj: line 1 is not a record (record 1 from fae_subtree)
   ERROR nothing was ingested: all 1 file(s) failed.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_6a``.


.. _example_plugin_ingest_test_7_6b:

... naming the plugin
~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_subtree

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_6b``.


.. _example_plugin_ingest_test_7_6c:

... and nothing it printed was stored: the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.6c ... and nothing it printed was stored: the directory

**Command:**

.. code-block:: console

   $ fae repo/crash get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_7_6d:

... nor a file
~~~~~~~~~~~~~~

7.6d ... nor a file

**Command:**

.. code-block:: console

   $ fae repo/crash/1_CampaignSummary.csv get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_7_6e:

... saying the first line is not a record
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: line 1 is not a record

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_6e``.


.. _example_plugin_ingest_test_7_7:

Re-ingesting reports every record up to date
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Up to date, nothing written: 5 files (fae\_subtree)

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_7``.


.. _example_plugin_ingest_test_7_8:

A dry run plans one entry per record
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: 5

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_8``.


.. _example_plugin_ingest_test_7_8a:

... and changes nothing under .fae
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: 9a1122f74c3352d3de499443d1c979a609e595cf3cf8abad0be9a3d72cd38293  ./.gitignore

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_8a``.


.. _example_plugin_ingest_test_7_9:

A key the plugin does not own refuses only its record
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: f3.jpg

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_9``.


.. _example_plugin_ingest_test_7_9a:

... and says how to override
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: \\-\\-force

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_9a``.


.. _example_plugin_ingest_test_7_9b:

The other records are not refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: f2.jpg:

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_9b``.


.. _example_plugin_ingest_test_7_9c:

The hand-set value survives
~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.9c The hand-set value survives

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg/cam0/f3.jpg get role
   "mine"


.. _example_plugin_ingest_test_7_9d:

--force replaces it with the plugin's value
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.9d --force replaces it with the plugin's value

**Get metadata:**

.. code-block:: console

   $ fae repo/pkg/cam0/f3.jpg get role
   "jpg"


.. _example_plugin_ingest_test_7_10:

-r plans the package directory once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_10``.


.. _example_plugin_ingest_test_7_10a:

... and each of its records once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_10a``.


.. _example_plugin_ingest_test_7_11:

A non-UTF-8 file name round-trips through the record
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: jpg

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_11``.


.. _example_plugin_ingest_test_7_12:

Worker processes plan the same records as the inline run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: repo/pkg  <-  fae\_subtree 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_7_12``.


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

7.14 A one-document directory plugin still lands on the directory

**Get metadata:**

.. code-block:: console

   $ fae repo/plain2 get flavour
   "plain"

