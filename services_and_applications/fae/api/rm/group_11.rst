.. _examples_rm_group_11:

Removing keys and whole documents
=================================

Tests what rm removes, what it leaves, and when a file stops being tracked.

DESIGN DECISIONS:

- rm KEY removes that key; the rest of the document is kept
- rm with no key removes the whole document; get then finds nothing (exit 3)
- Removing the last TOP-LEVEL key leaves nothing, so the file is no longer
  tracked, and rm says so on an INFO line

- Removing the last NESTED key leaves its parent, now empty ({"a": {}}): the
  document is not empty, so nothing is said and the file stays tracked. This
  is intended: rm removes exactly the key it is given, never its parents

- rm KEY on a file with no metadata is an error (exit 1): there is nothing
  to remove a key from


.. _example_rm_test_11_1:

Removing one key keeps the rest of the document
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

rm a removes a and leaves b

**Set metadata:**

.. code-block:: console

   $ fae data.txt set 'a=1'

**Set metadata:**

.. code-block:: console

   $ fae data.txt set 'b=2'

**Remove metadata:**

.. code-block:: console

   $ fae data.txt rm a

**Command:**

.. code-block:: console

   $ fae data.txt get
   {
       "b": 2
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_1``.


.. _example_rm_test_11_2:

rm with no key removes the whole document
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae whole.txt rm removes every key at once; get then finds nothing and exits 3

**Set metadata:**

.. code-block:: console

   $ fae whole.txt set 'a=1'

**Set metadata:**

.. code-block:: console

   $ fae whole.txt set 'b=2'

**Command:**

.. code-block:: console

   $ fae whole.txt rm

**Command:**

.. code-block:: console

   $ fae whole.txt get; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_2``.


.. _example_rm_test_11_3:

Removing the last top-level key stops tracking the file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With its only key gone the document is empty, and rm says the file is no longer tracked

**Set metadata:**

.. code-block:: console

   $ fae last.txt set 'only=1'

**Remove metadata:**

.. code-block:: console

   $ fae last.txt rm only 2>&1
   INFO last.txt: no metadata left, no longer tracked

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_3``.


.. _example_rm_test_11_4:

A file no longer tracked has no mapping
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

After its last key is removed, the repository no longer maps the file to a uuid

**Get metadata:**

.. code-block:: console

   $ fae mapping get last.txt 2>&1; echo "exit=$?"
   last.txt is not tracked in this repository.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_4``.


.. _example_rm_test_11_5:

Removing the last nested key leaves an empty parent
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

rm a.b removes b only; a stays, empty, and rm prints nothing

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set 'a.b=1'

**Remove metadata:**

.. code-block:: console

   $ fae nested.txt rm a.b 2>&1

**Command:**

.. code-block:: console

   $ fae nested.txt get
   {
       "a": {}
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_5``.


.. _example_rm_test_11_6:

A file with an empty object left is still tracked
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

{"a": {}} is not an empty document, so the file keeps its uuid

**Get metadata:**

.. code-block:: console

   $ fae mapping get nested.txt
   00000000-0000-4000-8000-000000000001

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_6``.


.. _example_rm_test_11_7:

Removing a key from a file with no metadata is an error
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

empty.txt has no metadata, so there is no key to remove: rm says so and exits 1

**Remove metadata:**

.. code-block:: console

   $ fae empty.txt rm k 2>&1; echo "exit=$?"
   ERROR No metadata mapping for empty.txt; nothing to load.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_7``.

