Publishing a Dataset With FAE
=============================

A dataset published on `Constellation <https://doi.ccs.ornl.gov/>`_, the
OLCF's data publishing platform, can include its ``.fae`` directory.
Constellation describes the dataset as a whole; the ``.fae`` directory adds
metadata for each file, in the terms of the dataset's own field. Anyone who
downloads just the ``.fae`` directory can search that metadata with
``fae <path> find`` and then download only the files they need, which matters
when a dataset is terabytes in size.

The same applies to any way of sharing a dataset: an archive, a Globus
collection, or a git repository (see :ref:`versioning-with-git`).

The commands used here are described in :doc:`../api/find/index` and
:doc:`../api/set_get/index`.

.. Example output on this page is verified by hand against the release these docs describe; pending
   test-suite snippets. Paths are shown relative to
   the dataset.

Know What You Are Publishing
----------------------------

**Publishing** ``.fae`` **publishes everything it records about every
tracked path**, including paths that are not part of the published data:

* every tracked path and file name;
* a content hash of every tracked file;
* every key anyone set or any plugin extracted, including working notes.

Before packaging, list what is tracked (``fae . -r get --paths``), and remove
the metadata of anything that should not go out with ``fae <path> rm``. If
part of the tree must stay private, publish it from a separate repository, or
from a subrepository that the parent does not record (see :doc:`subrepos`).

Checking the Metadata
---------------------

Search for what readers will search for, and check that the files you expect
come back:

.. code-block:: console

   $ fae . -r find '.experiment.type == "neutron_diffraction"'
   data/experiments/nd_001.h5
   data/experiments/nd_002.h5
   data/experiments/nd_015.h5
   top.h5

To list the tracked paths that **lack** a key, compare every tracked path
with those that have it (``find`` has no ``not``; see
:doc:`../api/find/index`):

.. code-block:: console

   $ comm -23 <(fae . -r get --paths | jq -r '.[] | keys[]' | sort) \
              <(fae . -r find '.author' | sort)
   data/experiments/nd_002.h5
   data/experiments/nd_015.h5
   top.h5

``fae . -r get --paths`` prints every tracked path with its metadata, so the
first list is everything the dataset's ``.fae`` describes. Use the same key
names across the dataset: ``find`` matches keys exactly, and a reader
searching ``experiment.temperature`` will not find files tagged
``exp.temp``.

.. note::

   ``fae . -r set`` gives the key to every **directory** under ``.`` as well
   as every file. That is often what you want for a dataset-wide key such as
   a licence, but it means directories appear in search results too.

Packaging
---------

Include the ``.fae`` directory with the data, or publish it on its own as a
small metadata package. Use the exclusions below for either archive; add
``data/ README.md`` to the archive inputs when distributing the data too.

Include ``.fae/fae-cache.*`` in the published package. A ready-built cache
speeds up searches and completion, especially for a metadata-only download,
and saves readers from having to rebuild it. Before packaging, finish all
metadata changes and run ``fae cache build``. Package a stable repository:
stop writers while building the cache and making the archive.

Exclude machine-local state, locks and plugin environments instead:

.. code-block:: console

   $ fae cache build
   $ tar -cf my_dataset_metadata.tar \
         --exclude='*.lock' \
         --exclude='.fae/watch_token*' --exclude='.fae/local.json' \
         --exclude='.fae/plugins/ingest/*/venv' \
         .fae/

A cache is derived data, not the authoritative metadata. FAE checks its
freshness; a transfer or later metadata change can invalidate it. In that
case readers can still search the JSON metadata and rebuild the cache for
faster subsequent searches. Including it avoids an unnecessary rebuild when
the downloaded cache remains usable. Git's ignore rules serve a different
purpose from a publication archive; do not use them to exclude the cache.

Installed plugins (``.fae/plugins/ingest/``) are included. Readers who want
to ingest with them must review and approve them first (see
:doc:`custom_plugins`).

Searching a Downloaded Dataset
------------------------------

**1. Download the** ``.fae`` **directory** into an empty directory, keeping its
name and its place at the top of the dataset. With Globus, transfer the
``.fae`` folder from the dataset's collection to a collection you can reach,
using the Globus web app or the ``globus transfer`` command with the two
collection IDs.

**2. Search it.** Run ``find`` from the directory that holds ``.fae``. No
``fae init`` is needed to search, and the data files do not need to be
present:

.. code-block:: console

   $ cd my_dataset
   $ fae . -r find '.experiment.type == "neutron_diffraction"'
   data/experiments/nd_001.h5
   data/experiments/nd_002.h5
   data/experiments/nd_015.h5
   top.h5

Use ``-r``: without it, ``.`` covers only the top level of the dataset (see
:doc:`basic_usage`). The paths are relative to where you searched, matching
the dataset's layout, so they can be passed straight to a download.

**3. Download the files you need**, by those paths, with the same tool.

Run ``fae init`` once in the directory if you will change metadata or move
files there, so your daemon watches it (see :doc:`concepts`).

Versioning the Metadata
-----------------------

``.fae`` holds plain JSON and is designed to be committed to git, with or
without the data it describes. See :ref:`versioning-with-git` for what is
committed, what is ignored, and what to do after cloning.

Troubleshooting
---------------

Every File Is Reported as Orphaned
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

In a metadata-only download, ``fae status`` reports every file as orphaned,
because none of the files are present:

.. code-block:: text

   Metadata
       5 tracked, 0 present, 5 orphaned

   Orphaned Metadata Detected
       data/experiments/nd_001.h5
           no matching file found in this repository
       ...

This is expected. As you download files into place, they are counted as
present.

Share Status Reports a Conflict After Downloading
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The downloaded files have your own permissions, so ``fae share status`` may
report that the record and the files disagree. Decide who should read your
copy with ``fae share set --private`` or ``fae share set <group>`` (see
:doc:`sharing`).

See Also
--------

* :ref:`versioning-with-git`: what is committed, and what to do after cloning
* :doc:`sharing`: deciding who can read your copy
* :doc:`subrepos`: keeping part of a tree out of a published repository
* :doc:`custom_plugins`: approving the plugins a dataset includes
* :doc:`../api/find/index`: the query syntax readers will use
