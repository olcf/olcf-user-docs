.. _examples_tracebacks_group_2:

Persisted State Traceback Regressions
=====================================

Malformed repository, registry, and plugin JSON must produce concise state
diagnostics rather than serializer, schema, or container tracebacks.


.. _example_tracebacks_test_T09:

Unsupported local plugin package
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A nonexistent local plugin path must not leak PluginManagerRuntimeException.

**Command:**

.. code-block:: console

   $ cd 'state' && fae plugin install ./does-not-exist; echo "exit=$?"
   ERROR Unsupported plugin package './does-not-exist' you must provide a valid path to:
    - plugin folder
    - plugin .zip file
    - plugin .tar.gz file
    - or a url that when downloaded resolves to one of the above.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T09``.


.. _example_tracebacks_test_T16:

Malformed global repository registry
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Init must report corrupt global JSON without leaking JsonSerializerException.

**Command:**

.. code-block:: console

   $ cd 'registry-repo' && FAE_GLOBAL_STATE_ROOT='corrupt-global' FAE_DAEMON_AUTOSTART=0 fae init; echo "exit=$?"
   ERROR Your repository registry could not be read.
     corrupt-global/.fae-global/repositories.json
     Expecting property name enclosed in double quotes at line 1, column 2
     This file lists the repositories you have created; it is
     machine-local and lives outside any repository, so the
     directory you are initialising is not at fault. Repairing
     it to `[]` is safe: no repository is touched, and running
     `fae init` again in each one registers it again.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T16``.


.. _example_tracebacks_test_T17:

Wrong mapping JSON shape
~~~~~~~~~~~~~~~~~~~~~~~~

Status must validate mapping shape before attempting dictionary operations.

**Command:**

.. code-block:: console

   $ cd 'mapping-shape' && fae status; echo "exit=$?"
   ERROR mapping-shape/.fae/mapping/0000.json: the file index is a JSON str, expected an object mapping paths to ids
   Repository
       mapping-shape
   Sharing
       declared   private
       effective  you only           in sync
   Daemon Service Health (<host>)
       STOPPED
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T17``.


.. _example_tracebacks_test_T21:

Malformed plugin JSON
~~~~~~~~~~~~~~~~~~~~~

Plugin installation must report corrupt JSON without leaking serializer internals.

**Command:**

.. code-block:: console

   $ cd 'state' && fae plugin install 'broken-plugin'; echo "exit=$?"
   ERROR broken-plugin has a plugin.json that is not valid JSON.
     Corrupt file encountered: broken-plugin/plugin.json
     Nothing was installed. Fix the manifest in the package and run the install again.
       malformed JSON at line 1, column 2: Expecting property name enclosed in double quotes
           1 | {
             | ^
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T21``.


.. _example_tracebacks_test_T22:

Plugin schema validation
~~~~~~~~~~~~~~~~~~~~~~~~

Missing required manifest fields must be returned as a concise configuration error.

**Command:**

.. code-block:: console

   $ cd 'state' && fae plugin install 'bad-manifest-plugin'; echo "exit=$?"
   ERROR bad-manifest-plugin has a plugin.json that does not match fae's manifest definition.
     Missing required field(s): provides, version
     A manifest needs name, version, and provides fields; every file_rules extension must start with a dot; a field fae does not define is refused, so check its spelling. The full definition is fae/plugin/plugin.schema.json.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T22``.


.. _example_tracebacks_test_T39:

Malformed mapping manifest
~~~~~~~~~~~~~~~~~~~~~~~~~~

A damaged mapping manifest must be refused like a damaged mapping shard, not leak JSONDecodeError.

**Command:**

.. code-block:: console

   $ cd 'mapping-manifest' && fae ./input.txt get; echo "exit=$?"
   ERROR This repository's file index could not be read.
     Corrupt file encountered: mapping-manifest/.fae/mapping/manifest.json
     Your metadata documents are unaffected; it is the index
     that maps paths to them which is damaged. Run `fae status`
     to see what the repository still knows about.
       malformed JSON at line 1, column 17: Expecting value
           1 | {"shard_count":
             |               ^
       likely in: shard_count
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T39``.

