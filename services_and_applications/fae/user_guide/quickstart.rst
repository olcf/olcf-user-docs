Quickstart
==========

This quickstart walks through the basics of working with an FAE repository.
You’ll create a repository, add metadata manually and with a plugin, search
that metadata, and check the repository status. Each step includes a link to
the full documentation for that topic. It assumes FAE is already installed; if
not, start with the Installation guide.

It assumes FAE is installed (see :doc:`installation`).

Set Up FAE
----------

Run ``fae setup`` once after installing:

.. code-block:: console

   $ fae setup

This creates your global configuration in ``~/.fae-global`` and adds tab
completion to your shell. It also starts FAE's optional background daemon,
which is not needed for anything in this guide. More: :ref:`installation-setup`.

Initialize a Repository
-----------------------

FAE stores metadata in a ``.fae`` directory at the top of the directory tree
it describes. Create one in your project directory:

.. code-block:: console

   $ cd /path/to/project

.. include:: ../api/snippets/plugin_ingest/test_19_1.rst

``fae init`` prints nothing when it succeeds. Every file under
``/path/to/project`` can now carry metadata. The examples below use two
NWChem input files in this directory, ``water.nw`` and ``methane.nw``. More:
:doc:`concepts`.

Setting Metadata
----------------

Use set to attach metadata to a file. You can set a single key-value pair, pass
a complete JSON object directly, or load metadata from a .json file.

.. include:: ../api/snippets/plugin_ingest/test_19_2.rst

Dots in a key create nested objects, so ``conditions.temperature`` is the key
``temperature`` inside the object ``conditions``. More, including how values
are typed: :ref:`setting-metadata`.

Retrieving Metadata
-------------------

``get`` with no key, as above, prints a file's whole document. Name a key to
print only that part:

.. include:: ../api/snippets/plugin_ingest/test_19_3.rst

More: :ref:`getting-metadata`.

Extracting Metadata With a Plugin
---------------------------------

Plugins extract metadata from files automatically. If you regularly extract the
same metadata from a standard file format, you can use a community plugin or
write your own. Plugins are installed per repository, not globally. When you
run fae plugin install, FAE looks for the closest .fae directory from your
current location and installs the plugin into that repository, so run the
command from somewhere inside the repository you want to use. 

Here, we start by cloning the NWChem plugin next to the project directory:

.. code-block:: console

   $ git clone https://code.ornl.gov/dlsw/fae/ingestion-plugins/nwchem.git ../nwchem

.. note::

   **Unverified example.** The clone needs ``code.ornl.gov`` credentials, so it could not be run
   here. The install and ingest steps below come from the test suite.

and installed from that local copy:

.. include:: ../api/snippets/plugin_ingest/test_19_5.rst

Then ingest every file in the project; ``-r`` goes before the command. FAE
finds the plugin that handles ``.nw`` files, runs it on each, and attaches
what it extracts:

.. include:: ../api/snippets/plugin_ingest/test_19_9.rst

The plugin's metadata is stored under its own key, ``nwchem``, alongside the
keys you set by hand, which are kept:

.. include:: ../api/snippets/plugin_ingest/test_19_8.rst

More, including ingesting one file, trusting plugins and writing your own:
:doc:`custom_plugins`.

Finding Files
-------------

Use find to search by metadata. It prints the path of each matching file. You
can write the query with or without quotes, though quotes are often convenient
for more complex expressions. Tab completion can help you explore available
keys and values as you build the query. Put -r before find to search
recursively under a path.

.. include:: ../api/snippets/plugin_ingest/test_19_10.rst

More, including the order of results and piping them into other commands:
:ref:`finding-metadata`.

Checking the Repository
-----------------------

``fae status`` summarizes the repository: where it is, how it is shared, how
many files are tracked, and the state of the daemon and the search cache:

.. include:: ../api/snippets/plugin_ingest/test_19_13.rst

Here the daemon is ``STOPPED`` because it was turned off for this run; nothing
in this guide needs it. More: :doc:`status`.

See Also
--------

* :doc:`basic_usage`: every metadata command in use
* :doc:`concepts`: how FAE is organised
* :doc:`custom_plugins`: plugins and ingest
* :doc:`../api/find/index`: the query language
