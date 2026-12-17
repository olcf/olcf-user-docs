.. Generated from fae-docs-olcf docs/olcf.rst by scripts/sync_to_olcf.py. Edit it there.

FAE on OLCF Systems
===================

FAE runs on OLCF systems as it does on any shared or parallel filesystem. The
general guidance for those, from how the daemon behaves on several nodes to
mount options and quotas, is in `HPC and Shared Filesystems <https://ornl.github.io/fae-docs/user_guide/hpc.html>`__; read it before relying on FAE across nodes. This page
records what is particular to OLCF.

Turn the Daemon Off and Move Files with ``fae mv``
--------------------------------------------------

On OLCF systems, turn the FAE daemon off and do not rely on it to follow moved
files. Instead, whenever you move files within a FAE repository or between
FAE repositories, move them with ``fae <path> mv <dest>``.

The daemon follows a move only on the node where it is running, so to be
effective a daemon would have to run on every node that touches your files:
each login, data-transfer and compute node. OLCF systems do not support
long-lived user daemons, so on any given node there may be no daemon
watching, and a file moved there with plain ``mv`` leaves its metadata behind
at the old path.

**Turn the daemon off once**, after installing FAE:

.. code-block:: console

   $ fae setup --no-daemon

This records ``{"daemon": {"autostart": false}}`` in your user config
(``~/.fae-global/config.json``), so no FAE command starts a daemon from then
on, on any node that shares your home directory. It also removes any
``@reboot`` crontab launcher an earlier ``fae setup`` installed. A daemon that
is already running is left running; stop it with ``fae daemon stop`` on that
node. ``fae setup --daemon`` turns the daemon back on.

**Move files with** ``fae mv``. It moves the path as ``mv`` would and carries
its metadata in the same command. It needs no daemon and starts none, and it
works the same on every node:

.. code-block:: console

   $ fae ./input.nw mv ./input_v2.nw           # rename a file
   $ fae a.h5 b.h5 mv archive/                 # several files into a directory
   $ fae ./run7 mv ./finished/run7             # a directory, with everything tracked below it
   $ fae ./run7 mv /lustre/proj/other_repo/    # into another FAE repository

Moves between FAE repositories, nested ones included, are supported. A
destination outside every FAE repository is refused and nothing is moved.
Every path is checked before any is moved, so a refusal moves nothing. To move
many files, pass them in one command (or on standard input with ``fae - mv
<dir>``) rather than running ``fae mv`` once per file: the metadata is then
written once for the whole command.

.. code-block:: console

   $ fae . -r find '.status == "done"' | fae - mv done/

**If a file was already moved with plain** ``mv``, name the old and the new
path and FAE moves only the metadata, after checking that the destination is
the file the metadata describes:

.. code-block:: console

   $ mv ./a.txt ./b.txt
   $ fae ./a.txt mv ./b.txt

**In batch jobs**, use ``fae mv`` in the job script; there is no need to start
or stop a daemon around it.

What Has Been Tested
--------------------

FAE has been tested and confirmed working on OLCF Data Transfer Nodes
(DTNs), including cross-repository moves between Lustre filesystems and DTN
local storage. GPFS has not been tested. If you encounter issues on GPFS or
other parallel filesystems, please report them.

.. Add here, once confirmed for the current release: supported OLCF systems
   and filesystems; how to install FAE at the site (module, environment,
   package index) and a path every node shares; the site's policy on user
   crontabs on login and compute nodes; Lustre mount
   options (flock) on the filesystems users write to; project-space and quota
   guidance, FAE_PLUGIN_STORE placement; a Slurm job template; support
   contacts.

See Also
--------

* `HPC and Shared Filesystems <https://ornl.github.io/fae-docs/user_guide/hpc.html>`__: the general guide
* `Installation <https://ornl.github.io/fae-docs/user_guide/installation.html>`__
* :doc:`publishing`: publishing a dataset on Constellation
