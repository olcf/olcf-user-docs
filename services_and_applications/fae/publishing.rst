.. Generated from fae-docs-olcf docs/publishing.rst by scripts/sync_to_olcf.py. Edit it there.

Publishing a Dataset With FAE
=============================

When you upload a dataset to `Constellation <https://doi.ccs.ornl.gov/>`_,
the OLCF's data publishing platform, you fill in a set of required fields
about the dataset. Those fields give users broad categories to search on, but
they describe the dataset as a whole, not the individual files in it. A
``README.md`` uploaded with the dataset can describe the files and their
layout in more detail, but it is written for people: a program cannot reliably
read it, or search it quickly.

FAE adds that finer-grained context. Upload the dataset's ``.fae`` directory
with the data, so that it sits next to the dataset on its Globus endpoint. The
``.fae`` directory holds metadata for each file as JSON, in the terms of the
dataset's own field, and is much smaller than the dataset it describes. With
``fae <path> find``, a user can query that metadata and pick out the
individual files that match their criteria. In practice, a user:

1. downloads only the ``.fae`` directory;
2. searches it with ``fae <path> find`` to understand what the dataset contains
   and which files they need;
3. downloads just those files.

For a dataset that is terabytes in size, that is the difference between
fetching a few files and fetching everything.

The same holds for agents, such as those in Super Intelligence (SI) workflows.
An agent cannot make good use of a dataset it does not understand, and reading
terabytes of data to find out what is in it is slow and costly. The ``.fae``
directory gives an agent a fast way in: it can read the JSON metadata directly,
or query it with ``fae <path> find``, to learn what the dataset contains and
discover the files relevant to its task, all without opening the data. Because
``find`` searches only the stored metadata, these queries stay fast however
large the dataset is.

Including ``.fae`` works the same way however you share a dataset: as an
archive, through a Globus collection, or as a git repository (see
`versioning with git <https://ornl.github.io/fae-docs/api/configuration.html>`__).

The commands used here are described in `find reference <https://ornl.github.io/fae-docs/api/find/index.html>`__ and
`set and get reference <https://ornl.github.io/fae-docs/api/set_get/index.html>`__.

.. Example output on this page is verified by hand against the release these docs describe; pending
   test-suite snippets. Paths are shown relative to
   the dataset.

Know What You Are Publishing
----------------------------

FAE stores metadata only for paths you have given metadata to. A path gets an
entry in ``.fae`` when you set at least one key on it (``fae <path> set``) or
extract metadata from it with a plugin (``fae <path> ingest``). Files you have
not done this for have no entry, and nothing about them is published.

For each path that has an entry, ``.fae`` stores the path, relative to the
directory where ``fae init`` was run (the FAE repository), the metadata set on
it by you, by anyone you share the FAE repository with, or by a plugin,
including working notes, and FAE's own records of the file, such as its
content hash. The Repository Structure section of
`Concepts <https://ornl.github.io/fae-docs/user_guide/concepts.html>`__ describes what is stored in full.

Publishing ``.fae`` makes all of this public, including entries for files
that are not in the dataset you publish: for example, files you left out of
the package but whose metadata you kept.

**See what is stored.** From the directory where ``fae init`` was run, list
every path that has an entry, with its metadata:

.. code-block:: console

   $ fae . -r get --paths

**Choose what is included.** Before packaging:

* remove one key from a path, such as a working note: ``fae <path> rm 'KEY'``;
* remove all of a path's metadata, which also removes its entry:
  ``fae <path> rm``;
* if part of your data should not be made public, keep it in a separate FAE
  repository, or in a subrepository that the parent does not record (see
  `subrepositories <https://ornl.github.io/fae-docs/user_guide/subrepos.html>`__).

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

To list the paths that have an entry but **lack** a key, compare every path
that has an entry with those that have the key (``find`` has no ``not``; see
`find reference <https://ornl.github.io/fae-docs/api/find/index.html>`__):

.. code-block:: console

   $ comm -23 <(fae . -r get --paths | jq -r '.[] | keys[]' | sort) \
              <(fae . -r find '.author' | sort)
   data/experiments/nd_002.h5
   data/experiments/nd_015.h5
   top.h5

``fae . -r get --paths`` prints every path that has an entry, with its metadata, so the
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
`plugins <https://ornl.github.io/fae-docs/user_guide/custom_plugins.html>`__).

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
`basic usage <https://ornl.github.io/fae-docs/user_guide/basic_usage.html>`__). The paths are relative to where you searched, matching
the dataset's layout, so they can be passed straight to a download.

**3. Download the files you need**, by those paths, with the same tool.

Run ``fae init`` once in the directory if you will change metadata or move
files there, so your daemon watches it (see `concepts <https://ornl.github.io/fae-docs/user_guide/concepts.html>`__).

Versioning the Metadata
-----------------------

``.fae`` holds plain JSON and is designed to be committed to git, with or
without the data it describes. See `versioning with git <https://ornl.github.io/fae-docs/api/configuration.html>`__ for what is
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
`sharing <https://ornl.github.io/fae-docs/user_guide/sharing.html>`__).

See Also
--------

* `versioning with git <https://ornl.github.io/fae-docs/api/configuration.html>`__: what is committed, and what to do after cloning
* `sharing <https://ornl.github.io/fae-docs/user_guide/sharing.html>`__: deciding who can read your copy
* `subrepositories <https://ornl.github.io/fae-docs/user_guide/subrepos.html>`__: keeping part of a tree out of a published repository
* `plugins <https://ornl.github.io/fae-docs/user_guide/custom_plugins.html>`__: approving the plugins a dataset includes
* `find reference <https://ornl.github.io/fae-docs/api/find/index.html>`__: the query syntax readers will use
