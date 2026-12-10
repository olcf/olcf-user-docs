.. _examples_plugin_ingest_group_1:

Plugin lifecycle
================

A plugin teaches fae to read one file format. It is installed INTO a
repository -- copied to .fae/plugins/ingest/<name>/, with its venv built
in this user's private plugin store rather than beside it -- so two repositories on the same machine can disagree about
which formats they understand, and a repository carries its plugins with it.

This group covers the install surface on its own: what an empty repository
reports, what installing a local plugin directory does to the tree, and how
a directory that is not a plugin is refused. Group 2 then shows the
installed plugin actually doing its job, which is the only way to know the
install was real rather than merely quiet.


.. _example_plugin_ingest_test_1_13:

Refusing a non-plugin directory
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A directory without a plugin.json must be refused without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae plugin install 'plugin_src/not-a-plugin'; echo "exit=$?"
   ERROR Provided plugin directory path is not valid plugin_src/not-a-plugin, unable to locate plugin.json
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_13``.


.. _example_plugin_ingest_test_1_14:

Installing a path that does not exist
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A missing plugin path must be refused without a traceback.

**Command:**

.. code-block:: console

   $ cd 'repo' && fae plugin install 'plugin_src/no-such-directory'; echo "exit=$?"
   ERROR Unsupported plugin package 'plugin_src/no-such-directory' you must provide a valid path to:
    - plugin folder
    - plugin .zip file
    - plugin .tar.gz file
    - or a url that when downloaded resolves to one of the above.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_14``.

