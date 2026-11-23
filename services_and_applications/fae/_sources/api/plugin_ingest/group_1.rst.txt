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


.. _example_plugin_ingest_test_1_1:

An empty repository lists no plugins
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: Plugins:

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_1``.


.. _example_plugin_ingest_test_1_2:

An empty repository names nothing
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_testplug

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_2``.


.. _example_plugin_ingest_test_1_3:

Installing reports the plugin name
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_testplug

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_3``.


.. _example_plugin_ingest_test_1_4:

Installing reports the version
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_4``.


.. _example_plugin_ingest_test_1_5:

The installed plugin is listed
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fae\_testplug

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_5``.


.. _example_plugin_ingest_test_1_6:

The listing carries the version
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: 0.1.0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_6``.


.. _example_plugin_ingest_test_1_7:

The plugin is installed inside the repository
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_dir\_exists repo/.fae/plugins/ingest/fae\_testplug

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_7``.


.. _example_plugin_ingest_test_1_8:

Its manifest was copied
~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_file\_exists repo/.fae/plugins/ingest/fae\_testplug/plugin.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_8``.


.. _example_plugin_ingest_test_1_9:

Its entry point was copied
~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_file\_exists repo/.fae/plugins/ingest/fae\_testplug/bin/plugin.py

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_9``.


.. _example_plugin_ingest_test_1_10:

A virtual environment was built for it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Installing builds the venv in the private store, not the repository

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_10``.


.. _example_plugin_ingest_test_1_11:

A different repository does not see it
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: fae\_testplug

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_11``.


.. _example_plugin_ingest_test_1_12:

A directory with no manifest is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: plugin.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_12``.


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

