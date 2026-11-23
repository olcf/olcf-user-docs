Constellation Integration
=========================

FAE integrates with `Constellation <https://constellation.ornl.gov>`_, the OLCF's
data publishing platform for curated scientific datasets.

Overview
--------

Constellation provides stable publication services for datasets generated on
OLCF HPC systems, making them available to the broader scientific community.
FAE enhances this by:

* Providing file-level metadata that complements Constellation's dataset-level metadata
* Enabling metadata queries before downloading large datasets
* Preserving provenance information throughout the publication process

Publishing Workflow
-------------------

Preparing Data for Publication
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

Before publishing to Constellation, ensure comprehensive metadata:

.. code-block:: console

   # Add publication metadata
   fae . -r set 'publication.status="ready"'
   fae . -r set 'publication.license="CC-BY-4.0"'
   fae . -r set 'publication.doi="pending"'
   
   # Verify all files have required metadata
   fae . -r find 'not .author or not .date'

Packaging with Metadata
^^^^^^^^^^^^^^^^^^^^^^^

Include the ``.fae`` repository when packaging datasets:

.. code-block:: console

   # Create dataset archive with metadata
   tar -cvf my_dataset.tar \
       data/ \
       .fae/ \
       README.md
   
   # Or create separate metadata package
   tar -cvf my_dataset_metadata.tar .fae/


Remote Metadata Queries
-----------------------

A key advantage of FAE is enabling metadata queries on remote datasets
without downloading the full data.

The Problem
^^^^^^^^^^^

Constellation datasets on Globus endpoints can be very large (terabytes to petabytes).
Downloading entire datasets just to find specific files is impractical.

The Solution
^^^^^^^^^^^^

If a .fae directory is present it can be downloaded and queried locally:

.. code-block:: console

   # Download just the metadata (megabytes instead of terabytes)
   globus transfer <endpoint>:/dataset/.fae ~/local/.fae
   
   # Query for files of interest
   fae . find '.temperature > 500 and .pressure < 100'
   
   # Now selectively download only needed files
   globus transfer <endpoint>:/dataset/file_001.h5 ~/local/

FAE's ``find`` command works even when the referenced files don't exist locally—it
queries the metadata to return file paths that can then be selectively downloaded.

Metadata Search Example
^^^^^^^^^^^^^^^^^^^^^^^

.. code-block:: console

   # Search published dataset metadata
   fae /path/to/downloaded/.fae find '.experiment.type == "neutron_diffraction"'
   
   # Results show paths to files on Constellation
   # /data/experiments/nd_001.h5
   # /data/experiments/nd_002.h5
   # /data/experiments/nd_015.h5
   
   # Download only those specific files via Globus

Consistent Key Usage
^^^^^^^^^^^^^^^^^^^^

Use consistent metadata keys across your dataset. FAE's tab completion
(populated from cached keys) helps maintain consistency:

.. code-block:: console

   # Good: consistent keys
   fae file1.h5 set 'experiment.temperature=300'
   fae file2.h5 set 'experiment.temperature=350'
   
   # Bad: inconsistent keys
   fae file1.h5 set 'experiment.temperature=300'
   fae file2.h5 set 'exp.temp=350'  # Different key structure!

Versioning Metadata
^^^^^^^^^^^^^^^^^^^

Since ``.fae`` contains plain text JSON, version it separately from large data:

.. code-block:: console

   git init
   cd .fae
   git add .
   git commit -m "Initial metadata for dataset v1.0"

This allows tracking metadata evolution without versioning terabytes of data.
