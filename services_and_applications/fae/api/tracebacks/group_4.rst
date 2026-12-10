.. _examples_tracebacks_group_4:

Runtime Boundary Traceback Regressions
======================================

Filesystem, completion, setup, and import failures must be
contained by the command-line boundary.


.. _example_tracebacks_test_T29:

Invalid global-state parent
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Non-permission OSError subclasses must not escape setup.

**Command:**

.. code-block:: console

   $ FAE_GLOBAL_STATE_ROOT='<global-root>-parent-file' fae setup; echo "exit=$?"
   ERROR fae's state directory cannot be created:
     <global-root>-parent-file/.fae-global
     Not a directory
     This location comes from FAE_GLOBAL_STATE_ROOT, or
     from your home directory when that is unset. It has
     to be a directory fae can create inside.
     Setting this up is what `fae setup` does, so there is
     nothing else to try until the location is usable.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T29``.


.. _example_tracebacks_test_T30:

Repository scan race
~~~~~~~~~~~~~~~~~~~~

A disappearing directory during status must be reported without FileNotFoundError.

**Command:**

.. code-block:: console

   $ cd 'scan-race' && PYTHONPATH='scandir-injection' FAE_TEST_SCANDIR_TARGET='scan-race' fae status; echo "exit=$?"
   ERROR The repository directory disappeared while it was being scanned:
     scan-race
   Repository
       scan-race
   Sharing
       declared   private
       effective  you only           in sync
   Daemon Service Health (<host>)
       STOPPED
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T30``.


.. _example_tracebacks_test_T35:

Missing import dependency
~~~~~~~~~~~~~~~~~~~~~~~~~

A dependency fae imports only when a command needs it (jq, for get) must be reported as missing, never dumped as an import traceback.

**Get metadata:**

.. code-block:: console

   $ cd 'import-block' && PYTHONPATH='import-block' fae input.txt get kind; echo "exit=$?"
   ERROR fae cannot run: a module it needs is missing (No module named jq (injected)).
     Reinstall fae into this Python environment.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T35``.

