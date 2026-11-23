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


.. _example_plugin_ingest_test_6_1:

A plugin with dir\_rules.contains installs
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Installed plugin fae\_dataset

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_1``.


.. _example_plugin_ingest_test_6_1a:

The installed plugin is listed
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_dataset

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_1a``.


.. _example_plugin_ingest_test_6_2:

contains under file\_rules is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: contains

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_2``.


.. _example_plugin_ingest_test_6_2a:

The refusal points at dir\_rules
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: dir\_rules

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_2a``.


.. _example_plugin_ingest_test_6_2b:

Nothing was installed
~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_badrules

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_2b``.


.. _example_plugin_ingest_test_6_3:

A directory holding every marker is claimed
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_dataset

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_3``.


.. _example_plugin_ingest_test_6_3a:

The dataset's document lands on the directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.3a The dataset's document lands on the directory

**Get metadata:**

.. code-block:: console

   $ fae repo/surveys/PR get kind
   "package"


.. _example_plugin_ingest_test_6_3b:

The plugin was handed the directory itself
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.3b The plugin was handed the directory itself

**Get metadata:**

.. code-block:: console

   $ fae repo/surveys/PR get target_is_dir
   true


.. _example_plugin_ingest_test_6_4:

Nothing inside the dataset is offered on its own
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.4 Nothing inside the dataset is offered on its own

**Command:**

.. code-block:: console

   $ fae repo/surveys/PR/Data/a.txt get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_6_5:

A partial match is not claimed
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: no ingest plugin

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_5``.


.. _example_plugin_ingest_test_6_5a:

A partial match gains no metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.5a A partial match gains no metadata

**Command:**

.. code-block:: console

   $ fae repo/surveys/partial get; echo "exit=$?"
   exit=3


.. _example_plugin_ingest_test_6_6:

-r plans the dataset exactly once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_6``.


.. _example_plugin_ingest_test_6_6a:

-r offers nothing beneath the dataset
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: surveys/PR/

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_6a``.


.. _example_plugin_ingest_test_6_7:

-r still descends an unclaimed directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Skipped, no plugin claims these extensions

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_7``.


.. _example_plugin_ingest_test_6_7a:

... and offers its files
~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: .csv

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_7a``.


.. _example_plugin_ingest_test_6_8:

A swept directory is claimed by its contents
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: PR  <-  fae\_dataset

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_8``.


.. _example_plugin_ingest_test_6_9:

--from accepts a contents-claimed directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: WARNING

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_9``.


.. _example_plugin_ingest_test_6_9a:

--from attaches the dataset's document to the file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.9a --from attaches the dataset's document to the file

**Get metadata:**

.. code-block:: console

   $ fae repo/target.bin get kind
   "package"


.. _example_plugin_ingest_test_6_10:

A contained name may be a directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_datadir

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_10``.


.. _example_plugin_ingest_test_6_10a:

... and the claim is stored
~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.10a ... and the claim is stored

**Get metadata:**

.. code-block:: console

   $ fae repo/sets/S1 get marker
   "datadir"


.. _example_plugin_ingest_test_6_11:

contains beats a directory name rule
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_dataset

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_11``.


.. _example_plugin_ingest_test_6_11a:

The name-rule plugin does not run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_byname

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_11a``.


.. _example_plugin_ingest_test_6_12:

The longer list wins without an ambiguity note
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: claimed by

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_12``.


.. _example_plugin_ingest_test_6_12a:

The shorter list's plugin does not run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_datadir

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_12a``.


.. _example_plugin_ingest_test_6_13:

An equal-length tie goes to the first plugin by name
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: T using alpha\_ds

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_13``.


.. _example_plugin_ingest_test_6_13a:

The tie is reported as an ambiguity
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: directory contents

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_13a``.


.. _example_plugin_ingest_test_6_13b:

The report names both plugins
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: zebra\_ds

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_13b``.


.. _example_plugin_ingest_test_6_13c:

Equal lists sharing a key are refused at install
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: allow-key-overlap

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_13c``.


.. _example_plugin_ingest_test_6_14:

The dry run plans the dataset
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: surveys/PR  <-  fae\_dataset

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_14``.


.. _example_plugin_ingest_test_6_14a:

Worker processes plan the same datasets as the inline walk
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: repo/sets/S1  <-  fae\_datadir 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_14a``.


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

