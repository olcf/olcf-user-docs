.. Generated from fae-docs-olcf docs/olcf.rst by scripts/sync_to_olcf.py. Edit it there.

FAE on OLCF Systems
===================

FAE runs on OLCF systems as it does on any shared or parallel filesystem. The
general guidance for those, from how the daemon behaves on several nodes to
mount options and quotas, is in `HPC and Shared Filesystems <https://ornl.github.io/fae-docs/user_guide/hpc.html>`__; read it before relying on FAE across nodes. This page
records what is particular to OLCF.

What Has Been Tested
--------------------

FAE has been tested and confirmed working on OLCF Data Transfer Nodes
(DTNs), including cross-repository moves between Lustre filesystems and DTN
local storage. GPFS has not been tested. If you encounter issues on GPFS or
other parallel filesystems, please report them.

.. Add here, once confirmed for the current release: supported OLCF systems
   and filesystems; how to install FAE at the site (module, environment,
   package index) and a path every node shares; the site's policy on user
   crontabs and background processes on login and compute nodes; Lustre mount
   options (flock) on the filesystems users write to; project-space and quota
   guidance, FAE_PLUGIN_STORE placement; a Slurm job template; support
   contacts.

See Also
--------

* `HPC and Shared Filesystems <https://ornl.github.io/fae-docs/user_guide/hpc.html>`__: the general guide
* `Installation <https://ornl.github.io/fae-docs/user_guide/installation.html>`__
* :doc:`publishing`: publishing a dataset on Constellation
