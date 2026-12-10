.. _examples_set_get_group_18:

Multiple Files
==============

Tests that metadata is isolated between different files.

DESIGN DECISIONS:

- Each file has its own independent metadata store
- Setting metadata on file A doesn't affect file B
- Same key name in different files have different values
- No 'leakage' of metadata between files
- Files can have completely different metadata schemas

Metadata isolation is fundamental. Users expect each file's metadata to
be independent, just like each file's content is independent.


.. _example_set_get_test_18_1a:

File 1 has id=1
~~~~~~~~~~~~~~~

Verify isolated metadata on file 1

**Get metadata:**

.. code-block:: console

   $ fae "multi1.txt" get "id"
   1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_1a``.


.. _example_set_get_test_18_1b:

File 2 has id=2
~~~~~~~~~~~~~~~

Verify isolated metadata on file 2

**Get metadata:**

.. code-block:: console

   $ fae "multi2.txt" get "id"
   2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_1b``.


.. _example_set_get_test_18_1c:

File 3 has id=3
~~~~~~~~~~~~~~~

Verify isolated metadata on file 3

**Get metadata:**

.. code-block:: console

   $ fae "multi3.txt" get "id"
   3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_1c``.


.. _example_set_get_test_18_2:

Files isolated
~~~~~~~~~~~~~~

Verify metadata doesn't leak between files

**Get metadata:**

.. code-block:: console

   $ fae "multi2.txt" get "unique" 2>&1 || echo ''

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_18_2``.

