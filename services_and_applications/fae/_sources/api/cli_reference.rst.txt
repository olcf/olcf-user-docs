CLI Reference
=============

The options, exit codes and conventions shared by every FAE command, and the
two command families. Introduced in :doc:`../user_guide/basic_usage`.

Run commands from a directory that still exists. If the current working
directory was deleted, FAE refuses to start and asks you to change to an
existing directory before retrying.

Global Options
--------------

These options are available for all commands:

.. code-block:: text

   -h, --help          Show help message and exit

Reading Paths From Standard Input
---------------------------------

``get``, ``set``, ``rm``, ``find`` and ``ingest`` accept ``-`` in place of a
path: the paths are then read from standard input, one per line, so the output
of ``fae <path> find`` can be piped into them. See :ref:`pipelines`.

.. _exit-codes:

Exit Codes
----------

FAE uses a few exit codes beyond 0 and 1 so that scripts can tell apart
cases they should handle differently.

.. list-table::
   :header-rows: 1
   :widths: 8 46 46

   * - Code
     - Meaning
     - What a script should do
   * - ``0``
     - Success. ``get`` of a key that holds ``null`` is a value, and exits 0.
       With several files, ``get`` exits 0 if at least one has the key.
     - Continue.
   * - ``1``
     - Something went wrong.
     - Read the message on stderr.
   * - ``2``
     - The command line could not be parsed.
     - Fix the command.
   * - ``3``
     - ``get`` found nothing: the key is absent, or the file has no
       metadata. Not an error; nothing is printed unless you add ``-v``, which
       says which on stderr.
     - Treat as "not found".
   * - ``65``
     - ``find`` printed results, but skipped metadata it could not read.
     - The results are usable but may be incomplete; run ``fae status``.
   * - ``73``
     - ``fae share set`` recorded the policy but could not fix every entry;
       the ones left are named with their owners.
     - Each named owner runs ``fae share set``.
   * - ``75``
     - A change lost to other writers on every retry; nothing was saved.
     - Safe to run again.
   * - ``77``
     - You are not a member of the repository's group.
     - Do not retry; ask to be added to the group.
   * - ``78``
     - Recording this file would expose it to people who cannot read it.
     - Change the file's permissions or group, or make the repository
       private. See :doc:`../user_guide/sharing`.

Commands
--------

FAE has two families of command:

**Repository Commands** name the command first and act on the repository you
are in, or on FAE itself:

.. code-block:: console

   $ fae <command> [subcommand] [options]

**Metadata Commands** name one or more paths first, then the action:

.. code-block:: console

   $ fae <path>... [-r] <action> [arguments]

.. toctree::
   :maxdepth: 3
   :caption: Command Families

   repository_commands
   metadata_commands

