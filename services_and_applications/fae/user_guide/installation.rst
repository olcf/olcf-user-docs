Installation
============

FAE is a Python package with one command, ``fae``. Install it into its own
virtual environment, then run ``fae setup`` once on each machine you use.

Full syntax of ``fae setup`` and ``fae version``: :ref:`cmd-fae-setup`. Next
step: :doc:`quickstart`.

Requirements
------------

* A POSIX operating system: Linux, macOS, or a BSD
* Python 3.12 or later
* A POSIX-compliant filesystem
* bash or zsh, for tab completion. FAE itself runs from any shell; only
  completion is limited to these two (see :doc:`completion`).

Installation From PyPI
----------------------

The package is published as ``fae-olcf``; the command it installs is ``fae``.

.. code-block:: console

   $ python3 -m venv ~/fae-venv
   $ source ~/fae-venv/bin/activate
   $ pip install fae-olcf

.. note::

   **Unverified example.** ``fae-olcf`` is not on the public PyPI index, so this could not be
   run here; use the package index your site provides.

Install FAE into its own virtual environment. The package pins exact versions
of its dependencies, so installing it into an environment you use for other
work can upgrade or downgrade packages that environment already has.

Installation From Source
------------------------

This is not the recommended approach.

.. code-block:: console

   $ git clone https://code.ornl.gov/dlsw/fae/fae.git
   $ cd fae
   $ bazel build :fae
   $ python3 -m pip install ./bazel-bin/fae_olcf-<version>-py3-none-any.whl

Replace ``<version>`` with the version you built. ``bazel-bin`` keeps the
wheels from earlier builds, so name the file explicitly rather than using a
wildcard.

.. note::

   **Unverified example.** The repository needs ``code.ornl.gov`` credentials, so the clone and
   build could not be run here. The wheel name matches the build definition.

.. _installation-setup:

After Installing: ``fae setup``
-------------------------------

Run ``fae setup`` once after installing, and again after each upgrade:

.. code-block:: console

   $ fae setup

``fae setup`` changes files outside FAE's own directories. It:

#. **Creates your global state directory**, ``~/.fae-global`` (or
   ``$FAE_GLOBAL_STATE_ROOT/.fae-global``), if it does not exist. This holds
   your repository list and your user settings. See
   :doc:`../api/configuration`.

#. **Adds a tab-completion line to your shell startup file**, ``~/.bashrc`` or
   ``~/.zshrc``. See :doc:`completion` for exactly what is written and how
   to remove it.

#. **Sets up the background daemon** and starts it, unless you have turned
   the daemon off (see the note below). See :doc:`daemon` for what this
   involves.

``fae setup`` affects only the machine you run it on. See :doc:`hpc` for
systems with several login nodes.

.. note::

   **The daemon is optional.** FAE's core features (setting, viewing,
   editing, removing, searching, and ingesting metadata) work without it. The
   daemon adds conveniences, such as carrying a file's metadata along when the
   file is moved with an ordinary ``mv``. See :doc:`daemon` for what it does.

   Even if you never run ``fae setup``, the daemon is started automatically
   by the first command that uses metadata (``fae <path> set``, ``get``,
   ``find``, and so on) and by ``fae init``. If you do not want the daemon,
   turn it off in your user config file, ``~/.fae-global/config.json``:

   .. code-block:: json

      {"daemon": {"autostart": false}}

   or with the environment variable ``FAE_DAEMON_AUTOSTART=0``, which takes
   precedence over the file. With the daemon turned off, no command starts it,
   and ``fae setup`` does only steps 1 and 2. Stop a daemon that is already
   running with ``fae daemon stop``. See :doc:`../api/configuration`.

   Turning the daemon off does not undo an earlier ``fae setup``, which may
   have added an entry to your crontab that starts the daemon when the
   machine boots. Run ``fae setup`` again: it lists any such entry, which you
   can then remove with ``crontab -e``.

Verify Installation
-------------------

.. code-block:: console

   $ fae version
   <version>

``fae version`` prints the installed version. To check the optional daemon,
run ``fae daemon status`` (see :doc:`daemon`).

See Also
--------

* :doc:`quickstart`: a first repository, step by step
* :ref:`cmd-fae-setup`: what ``fae setup`` does, and its exit status
* :doc:`daemon`: the optional background daemon
* :doc:`completion`: tab completion in bash and zsh
* :doc:`hpc`: installing on systems with several login nodes
