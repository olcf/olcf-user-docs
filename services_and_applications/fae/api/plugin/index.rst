``fae plugin``
==============

``fae plugin`` lists, installs and trusts the ingest plugins of the repository
you are in. Introduced in :doc:`../../user_guide/custom_plugins`. The examples
at the end come from the test suite.

Syntax
------

.. code-block:: console

   $ fae plugin ls
   $ fae plugin install [PATH_OR_URL] [--yes] [--allow-key-overlap] [--allow-world-writable]
   $ fae plugin trust NAME... | --all [--yes [--allow-world-writable]]

Plugins are per repository, so these run inside one. There is no command to
remove a plugin.

Subcommands
-----------

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Subcommand
     - Effect
   * - ``ls``
     - List the plugins installed in this repository: version, whether its
       environment is usable, and whether you trust its content.
   * - ``install PATH_OR_URL``
     - Install a plugin from a local directory, a ``.zip`` or ``.tar.gz``
       archive of one, or an ``http(s)`` URL of such an archive, and trust
       it. A plain ``.tar`` or ``.tgz`` file and git URLs are not accepted.
   * - ``install``
     - With no argument, build the environment of every plugin you trust
       here. Run it after cloning, after trusting a plugin, or after a pull
       that changed a plugin's ``requirements.txt``.
   * - ``trust NAME...``, ``trust --all``
     - Show a plugin's files and requirements, and ask whether to trust its
       current content on your account.

Options
-------

.. list-table::
   :header-rows: 1
   :widths: 30 70

   * - Option
     - Effect
   * - ``--yes``, ``-y``
     - ``install``: replace an installed plugin without asking. ``trust``:
       trust without asking. Required without a terminal.
   * - ``--allow-key-overlap``
     - ``install``: install even though another plugin provides one of the
       same keys for the same file types.
   * - ``--allow-world-writable``
     - With ``--yes``, accept a plugin that any user on the machine could
       have modified. Without it, ``--yes`` refuses such a plugin.

.. _plugin-trust-states:

Trust States
------------

``fae plugin ls`` shows each plugin's state for you:

.. list-table::
   :header-rows: 1
   :widths: 20 80

   * - State
     - Meaning
   * - ``trusted``
     - You approved this exact content.
   * - ``untrusted``
     - Someone else installed it, and you have not approved it.
   * - ``changed``
     - You approved it, but its files have changed since.

``FAE_PLUGIN_TRUST=all`` runs every plugin without asking and without
recording an approval (see :doc:`../configuration`).

Exit Status
-----------

``install`` exits ``1`` when what it is given is not a plugin directory, a
supported archive or a URL of one, and when a directory has no
``plugin.json``. See :ref:`exit-codes` for the codes shared by all commands.

.. _examples_plugin:

Examples
--------

.. The plugin_ingest test suite covers both `fae plugin` and `fae <path>
   ingest`. Until it is split, the examples for this
   page are in the final appendix; remove this section when the generator
   writes a `plugin` suite here.

The ``fae plugin`` examples are in the ``plugin_ingest`` test suite:

* :ref:`examples_plugin_ingest_group_1`: listing and installing plugins.
* :ref:`examples_plugin_ingest_group_19`: the quickstart, installing a
  plugin and ingesting with it.
