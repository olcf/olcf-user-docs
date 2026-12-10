.. _examples_plugin_ingest_group_14:

Plan path types
===============

Each path key of a rule may say what its path is relative to, with one of
four values: relative\_to\_cwd, relative\_to\_project\_root, relative\_to\_scope
(inside a scope only) and relative\_to\_from (the directory of the path
read; \`to\` only). \`from\_path\_type\` and \`directory\_path\_type\` default
to today's bases; \`to\_path\_type\` is REQUIRED whenever \`to\` is written.

The path's shape is enforced per base: never a leading / or ./, and ..
only under relative\_to\_from, where the resolved path must stay inside the
repository.


.. _example_plugin_ingest_test_14_1a:

... and the real run adds the cfg's metadata to the dat
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/runs/r1/out/x.dat get origin
   "x"


.. _example_plugin_ingest_test_14_1b:

... in every directory the pattern reaches
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/runs/r2/out/y.dat get origin
   "y"


.. _example_plugin_ingest_test_14_6:

... for every source
~~~~~~~~~~~~~~~~~~~~

**Get metadata:**

.. code-block:: console

   $ fae repo/collected/y.dat get origin
   "y"


.. _example_plugin_ingest_test_14_9:

a plan with path types
~~~~~~~~~~~~~~~~~~~~~~

A plan naming its bases runs without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae runs -r ingest --plan 'plans/sidecar.toml'; echo "exit=$?"
   4 files matched for ingestion; 4 parallel ingestion workers; execution mode: one-shot.
   Up to date, nothing written: 4 files (fae_cfg)
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_14_9``.


.. _example_plugin_ingest_test_14_9a:

a to outside the repository
~~~~~~~~~~~~~~~~~~~~~~~~~~~

A to that climbs out of the repository is an error, never a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae runs/r1 -r ingest --plan 'plans/escape.toml'; echo "exit=$?"
   1 file matched for ingestion; 1 parallel ingestion worker; execution mode: one-shot.
   ERROR repo/runs/r1/in/x.cfg: rule 1 adds to x.dat, which lies outside the repository: a to may not climb out of it.
   Up to date, nothing written: 1 file (fae_cfg)
   Skipped, no plugin claims these extensions:
     .dat             1 file
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_14_9a``.

