*********************
Spack on OLCF Systems
*********************

.. attention::
    OLCF uses `Spack <https://spack.io>`_ internally to deploy software, but does not provide user support for it.
    The guidance on this page is provided on a best-effort basis and may not work for every use case.
    Spack is an independent project, supported by the `High Performance Software Foundation <https://hpsf.io/>`_.
    For further help, see the `Spack documentation <https://spack.readthedocs.io>`_ and community resources.

Overview
========

`Spack <https://spack.io>`_ is a package manager for HPC.
It builds software from source for the exact compilers, MPI, and GPU libraries you choose.

This page gets you from nothing to a working Spack environment on an OLCF system:

#. `Install Spack`_.
#. `Generate an Environment`_ configured for your system, compiler toolchain, and GPU support.
#. `Add Specs and Install`_ the software you need.
#. `Use the Installed Software`_ or `Build a Container from an Environment`_.

A short `Spack Basics`_ section covers the concepts used along the way.
This page is not a replacement for the `Spack documentation <https://spack.readthedocs.io>`_.

Install Spack
=============

Clone Spack and source its setup script to make ``spack`` available in the current shell.
Install Spack on a filesystem that is accessible from compute nodes and has sufficient space.

.. code-block:: bash

   $ git clone --depth=2 --branch=releases/v1.2 https://github.com/spack/spack.git ~/spack
   $ source ~/spack/share/spack/setup-env.sh

Check that it works:

.. code-block:: bash

   $ spack --version

Generate an Environment
=======================

Select the system, compiler toolchain, and GPU support you need.
The generator produces a ``spack.yaml`` file that configures Spack for the selected system, including compilers, MPI, repositories, and the NCCS binary cache.

.. raw:: html

   <link rel="stylesheet" href="../../_static/spack-generator/generator.css">
   <div data-spack-generator></div>
   <script src="../../_static/spack-generator/nunjucks.min.js"></script>
   <script src="../../_static/spack-generator/generator.js"></script>

|

Copy or download the result and save it as ``spack.yaml`` in a new directory, for example ``~/test_env/spack.yaml``.

Add Specs and Install
=====================

The generated file does not include the packages you want to build.
Add your specs to the empty ``[]`` in the marked section of the ``MAIN`` group.
You do not need to specify a compiler; the selected toolchain is applied automatically.
Available packages can be browsed at https://packages.spack.io.

.. code-block:: yaml

   ################################################################################
   # ADD YOUR OWN SPECS HERE IN THE EMPTY []
   ################################################################################
       specs:
       - matrix:
         - [hdf5 +mpi, netcdf-c]
         - - "%gcc_t"

Then activate the environment, resolve the dependencies, and build:

.. code-block:: bash

   $ spack env activate ~/test_env
   $ spack concretize
   $ spack install

.. danger::
    Do not use ``spack add`` with a generated file.
    It adds specs outside the ``MAIN`` group, so they are not built with the selected toolchain.

Use the Installed Software
==========================

With the environment active, list and load what you installed:

.. code-block:: bash

   $ spack find               # list installed packages
   $ spack load hdf5          # add it to your PATH, LD_LIBRARY_PATH, etc.

In a new shell or batch script, source ``setup-env.sh`` and activate the environment again before loading packages.

Build a Container from an Environment
=====================================

Spack can turn an environment into a container definition file.
Environments created with the OLCF Environment Generator already include the correct container configuration for the selected system, so you can run ``spack containerize`` on them directly.

.. code-block:: bash

   $ spack env activate ~/test_env
   $ spack containerize > myenv.def       # print the container definition
   $ apptainer build myenv.sif myenv.def  # build the image

.. note::

   The package repositories in the Spack container may not be up-to-date.
   This can cause the container build to fail with errors about unknown versions.
   You can fix this by adding ``spack -e . repo update builtin nccs`` after ``. /opt/spack/share/spack/setup-env.sh`` in the Apptainer definition file.

Spack Basics
============

Specs
-----

A *spec* describes what you want to install.
You only state the parts you care about, and Spack fills in the rest.

.. list-table::
   :header-rows: 1
   :widths: 35 65

   * - Spec
     - Meaning
   * - ``hdf5``
     - Any version, default options
   * - ``hdf5@1.14``
     - A version in the 1.14 series
   * - ``hdf5 +mpi``
     - Enable the ``mpi`` variant (``~mpi`` disables it)
   * - ``hdf5 %gcc@13``
     - Build with a specific compiler
   * - ``hdf5 ^openmpi``
     - Depend on a specific package (here, as the MPI provider)

Use ``spack info`` to see a package's versions and variants, and ``spack spec`` to preview what Spack *would* install, including every dependency, before it builds anything:

.. code-block:: bash

   $ spack info hdf5          # versions and variants
   $ spack spec hdf5          # preview the concretized build

Environments
------------

An *environment* is a named, reproducible set of packages described by a ``spack.yaml`` file.
Environments are the recommended way to work on a project, and the generator above produces one for you.
To create an environment by hand instead:

.. code-block:: bash

   $ spack env create myenv            # create an environment
   $ spack env activate myenv          # make it the active one
   $ spack add hdf5 netcdf-c           # add specs to spack.yaml
   $ spack concretize                  # resolve the full dependency graph
   $ spack install                     # build everything in the environment
   $ spack env deactivate

Where to Go Next
================

* `Spack documentation <https://spack.readthedocs.io>`_ — the full reference.
* `Spack tutorial <https://spack-tutorial.readthedocs.io>`_ — a longer, hands-on walkthrough.
* `NCCS packages <https://github.com/olcf/nccs-spack-packages>`_ — custom packages maintained by NCCS for use on OLCF machines.
