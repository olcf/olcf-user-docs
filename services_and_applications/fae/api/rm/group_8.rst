.. _examples_rm_group_8:

Terminal Traceback Regressions
==============================

Remove failures must be concise diagnostics, never Python tracebacks. IDs
refer to CLI\_TRACEBACK\_PATHWAYS.md.


.. _example_rm_test_T04:

Remove outside repository
~~~~~~~~~~~~~~~~~~~~~~~~~

An outside path must be rejected without leaking RemoveException.

**Command:**

.. code-block:: console

   $ cd 'rm_attr_test_dir' && FAE_DAEMON_AUTOSTART=0 fae '<rm-outside>/outside.txt' rm; echo "exit=$?"
   ERROR File is not in a fae repo <rm-outside>/outside.txt
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T04``.


.. _example_rm_test_T13:

Remove through scalar metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Traversing through a scalar must produce an actionable path error.

**Remove metadata:**

.. code-block:: console

   $ cd 'rm_attr_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./scalar.txt rm outer.child; echo "exit=$?"
   ERROR Cannot use outer.child: outer is a value, not an object or a list
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T13``.

