.. _examples_tracebacks_group_3:

Plugin Traceback Regressions
============================

Plugin environment, network, and copy failures must be translated at the CLI
boundary rather than exposing subprocess, Requests, or shutil tracebacks.


.. _example_tracebacks_test_T26:

Plugin dependency installation failure
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A failing pip subprocess must be summarized without CalledProcessError.

**Command:**

.. code-block:: console

   $ cd 'plugins' && fae plugin install 'requirements-plugin'; echo "exit=$?"
   WARNING: Requirement '/definitely/missing-package.whl' looks like a filename, but the file does not exist
   [notice] A new release of pip is available: 25.0.1 -> 26.3
   [notice] To update, run: python -m pip install --upgrade pip
   ERROR: missing-package.whl is not a valid wheel filename.
   ERROR Installing the dependencies for bad_requirements failed (pip exited 1).
     requirements: <global-root>/.fae-global/plugins/src/ed6bde01b30722fcecac5017b16b904635a073d099e6eae56c39e49abfba4298/requirements.txt
     The plugin is installed but its environment is not usable; pip's own output above says why.
     Fix the cause, then run 'fae plugin install' to rebuild it.
   bad_requirements: unverifiable: plugin.json declares no remote
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T26``.


.. _example_tracebacks_test_T27:

Plugin download connection failure
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A Requests failure after server discovery must be translated to a CLI error.

**Command:**

.. code-block:: console

   $ cd 'plugins' && fae plugin install 'http://127.0.0.1:42505/plugin.zip'; echo "exit=$?"
   ERROR Failed to connect to the URL: ('Connection aborted.', RemoteDisconnected('Remote end closed connection without response'))
     source: http://127.0.0.1:42505/plugin.zip
     Nothing was installed. The server accepted the connection and then dropped it, so this may be worth retrying.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T27``.


.. _example_tracebacks_test_T28:

Plugin package copy failure
~~~~~~~~~~~~~~~~~~~~~~~~~~~

A special file in a plugin package must not leak shutil.SpecialFileError.

**Command:**

.. code-block:: console

   $ cd 'plugins' && fae plugin install 'special-file-plugin'; echo "exit=$?"
   ERROR special-file-plugin/not-copyable.sock is not a regular file or directory. A plugin directory may hold only regular files and directories, so this plugin cannot be trusted or run. Replace the entry with a regular file, or remove it.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T28``.

