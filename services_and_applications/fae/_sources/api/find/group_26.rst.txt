.. _examples_find_group_26:

Terminal Traceback Regressions
==============================

Find failures must remain user-facing errors and must never expose Python
tracebacks. IDs refer to CLI\_TRACEBACK\_PATHWAYS.md.


.. _example_find_test_T10:

Find outside a repository
~~~~~~~~~~~~~~~~~~~~~~~~~

Find must translate a missing repository instead of leaking MetadataPathMapException.

**Find files:**

.. code-block:: console

   $ cd '<find-outside>' && FAE_DAEMON_AUTOSTART=0 fae ./outside.txt find 'foo == 1'; echo "exit=$?"
   ERROR Path './outside.txt' does not appear to be in a fae repo. Please run 'fae init' first, or cd into a directory that is a fae repo.
   Known repos are:
     find_test_dir
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T10``.


.. _example_find_test_T12F:

Malformed find query
~~~~~~~~~~~~~~~~~~~~

A query-parser failure in find must not expose MetadataQueryException.

**Find files:**

.. code-block:: console

   $ cd 'find_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./file1.txt find 'foo =='; echo "exit=$?"
   ERROR invalid expression '['.foo', <QueryOperator.EQUAL_TO: '=='>]' conditional ends with operator .foo
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T12F``.


.. _example_find_test_T19F:

Malformed metadata during find
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Find must report corrupt per-file metadata without leaking MetadataJSONException.

**Find files:**

.. code-block:: console

   $ cd 'find_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./file2.txt find 'name == "banana"'; echo "exit=$?"
   ERROR .fae/metadata/user/00000000.json: malformed JSON, Expecting property name enclosed in double quotes at line 1, column 2
   WARNING 1 file(s) skipped, contain formatting errors or invalid metadata (run `fae status` to see which)
   exit=65

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T19F``.


.. _example_find_test_T19F-code:

Corrupt metadata reports partial results
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 65

**Find files:**

.. code-block:: console

   $ cd 'find_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./file2.txt find 'name == "banana"' 2>/dev/null; echo "exit=$?"
   exit=65

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T19F-code``.


.. _example_find_test_T19F-ok:

A healthy search still exits 0
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Run, expecting exit code 0

**Find files:**

.. code-block:: console

   $ cd 'find_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./file1.txt find 'name == "apple"' 2>/dev/null; echo "exit=$?"
   file1.txt
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T19F-ok``.


.. _example_find_test_T19F-warn:

Corrupt metadata is named on stderr
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: skipped

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T19F-warn``.

