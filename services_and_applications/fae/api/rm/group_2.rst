.. _examples_rm_group_2:

Remove Nested Keys
==================

Tests removing keys from nested object structures using dot notation.

DESIGN DECISIONS:

- Dot notation specifies the path to the key: .a.b.c.d
- Removing a leaf key preserves sibling keys at the same level
- Removing an intermediate key removes it AND all its children
- Removing the only child of a parent leaves the parent as empty object {}
- The parent object structure is preserved even when emptied
- Top-level keys with nested content can be removed entirely

This is surgical deletion: you can remove exactly what you want without
affecting unrelated parts of the structure. The preservation of empty
parent objects follows JSON semantics - the path to that location still
exists, just with no content.


.. _example_rm_test_2_1:

Remove deeply nested key
~~~~~~~~~~~~~~~~~~~~~~~~

Remove a specific key from a deeply nested object

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.a.b.c.d="value"'

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.a.b.c.e="other"'

**Remove metadata:**

.. code-block:: console

   $ fae nested.txt rm '.a.b.c.d'

**Command:**

.. code-block:: console

   $ fae nested.txt get
   {
       "a": {
           "b": {
               "c": {
                   "e": "other"
               }
           }
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_1``.


.. _example_rm_test_2_2:

Remove entire nested branch
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove an entire nested object branch

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.x.y.z="deep"'

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.x.w="shallow"'

**Remove metadata:**

.. code-block:: console

   $ fae nested.txt rm '.x.y'

**Command:**

.. code-block:: console

   $ fae nested.txt get
   {
       "x": {
           "w": "shallow"
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_2``.


.. _example_rm_test_2_3:

Remove top-level key with children
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove a top-level key that contains nested children

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.config.debug=true'

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.config.verbose=false'

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.name="test"'

**Remove metadata:**

.. code-block:: console

   $ fae nested.txt rm '.config'

**Command:**

.. code-block:: console

   $ fae nested.txt get
   {
       "name": "test"
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_3``.


.. _example_rm_test_2_4:

Remove key leaves empty parent object
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Removing the only child key leaves an empty parent object

**Set metadata:**

.. code-block:: console

   $ fae nested.txt set '.empty.child="value"'

**Remove metadata:**

.. code-block:: console

   $ fae nested.txt rm '.empty.child'

**Command:**

.. code-block:: console

   $ fae nested.txt get
   {
       "empty": {}
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_4``.

