Operations
==========

This section provides detailed documentation of FAE's base operations. FAE base commands follow this general pattern:

.. code-block:: console

   $ fae <command> [arguments]

Initialize FAE Repo
-------------------

Initialize a FAE repository in the current directory.

.. code-block:: console

   $ cd /path/to/data
   $ fae init


Status of FAE Repo
------------------

To determine the health and status of the FAE repo the status command can be
evoked, it will identify if the daemon background process is running correctly
and if the metadata files are correctly associated with a file.

.. code-block:: console

   $ fae status
   
   Daemon Service Health
           STOPPED
   
   Orphaned Metadata Detected
           hot_cold.txt


FAE Plugins
-----------

Installing Plugins
^^^^^^^^^^^^^^^^^^

Install a plugin from a local path:

.. code-block:: console

   $ fae plugin install /path/to/plugin

Install from a Git repository:

.. code-block:: console

   $ fae plugin install https://github.com/user/fae-plugin-chemistry.git

Listing Plugins
^^^^^^^^^^^^^^^

.. code-block:: console

   $ fae plugin list


