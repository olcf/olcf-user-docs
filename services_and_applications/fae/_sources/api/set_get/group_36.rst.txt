.. _examples_set_get_group_36:

Terminal Traceback Regressions
==============================

Every command may fail, but must emit a concise user-facing diagnostic rather
than Python's terminal traceback.


.. _example_set_get_test_T03:

Get outside repository
~~~~~~~~~~~~~~~~~~~~~~

An outside path must be rejected without leaking GetException.

**Command:**

.. code-block:: console

   $ cd 'set_get_test' && FAE_DAEMON_AUTOSTART=0 fae 'set_get_test-outside/outside.txt' get; echo "exit=$?"
   ERROR File is not in a fae repo set_get_test-outside/outside.txt
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T03``.


.. _example_set_get_test_T11:

Malformed set expression
~~~~~~~~~~~~~~~~~~~~~~~~

Malformed colon syntax must be translated to a concise parse error.

**Set metadata:**

.. code-block:: console

   $ cd 'case-set-parser' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt set 'foo:'; echo "exit=$?"
   ERROR ERROR - looks like a missing value: {"foo": }
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T11``.


.. _example_set_get_test_T12G:

Malformed get query
~~~~~~~~~~~~~~~~~~~

A query-parser failure in get must not expose MetadataQueryException.

**Get metadata:**

.. code-block:: console

   $ cd 'case-get-query' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt get '()'; echo "exit=$?"
   ERROR Expression names no key to look up: '.'
     A query is a key path, optionally compared, joined by and / or:
       .name
       .details.color == "red"
       .age >= 18 and .tags[] == "new"
     Comparisons are  ==  !=  >  >=  <  <=
     in query:  ()
     A get query is a key path, optionally compared:
       fae <path> get name
       fae <path> get details.color
       fae <path> get 'details.color == "red"'
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T12G``.


.. _example_set_get_test_T14:

Unsupported filesystem object
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Setting metadata on a FIFO must report unsupported input without a traceback.

**Set metadata:**

.. code-block:: console

   $ cd 'case-fifo' && FAE_DAEMON_AUTOSTART=0 fae ./unusual-target set 'kind=fifo'; echo "exit=$?"
   ERROR Unable to hash path because unsupported posix path type specified 'fifo'.
     fae records metadata about files and directories. A fifo,
     socket or device node has no contents to fingerprint, so
     there is nothing for a metadata record to refer to.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T14``.


.. _example_set_get_test_T15:

Malformed mapping JSON
~~~~~~~~~~~~~~~~~~~~~~

Corrupt mapping JSON must be reported without leaking serializer internals.

**Command:**

.. code-block:: console

   $ cd 'case-corrupt-map' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt get; echo "exit=$?"
   ERROR Failed to deserialize mapping metadata, malformed json likely, in .fae/mapping/0000.json: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
       malformed JSON at line 1, column 2: Expecting property name enclosed in double quotes
           1 | {
             | ^
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T15``.


.. _example_set_get_test_T18:

Missing FAE metadata record
~~~~~~~~~~~~~~~~~~~~~~~~~~~

get returns the user's metadata when only the FAE record is missing, without a traceback.

**Get metadata:**

.. code-block:: console

   $ cd 'case-missing-fae-metadata' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt get | grep -q '"foo": 1'; echo "exit=$?"
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T18``.


.. _example_set_get_test_T19S:

Malformed user metadata during set
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Set must report corrupt metadata without leaking MetadataJSONException.

**Set metadata:**

.. code-block:: console

   $ cd 'case-corrupt-user-metadata' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt set 'bar=2'; echo "exit=$?"
   ERROR Failed to deserialize user metadata, malformed json likely, in .fae/metadata/user/00000000.json: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
       malformed JSON at line 1, column 2: Expecting property name enclosed in double quotes
           1 | {
             | ^
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T19S``.


.. _example_set_get_test_T20:

Wrong mapping UUID type
~~~~~~~~~~~~~~~~~~~~~~~

A non-string UUID must produce a schema diagnostic rather than TypeError.

**Command:**

.. code-block:: console

   $ cd 'case-bad-uuid-type' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt get; echo "exit=$?"
   ERROR the file index maps 'input.txt' to a JSON int, expected an id string
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_T20``.

