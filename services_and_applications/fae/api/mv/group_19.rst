.. _examples_mv_group_19:

Relative Path Handling
======================

Tests that various forms of relative paths work correctly with fae commands.

DESIGN DECISIONS:

- ./file.txt should work identically to file.txt
- ../sibling/file.txt should correctly resolve parent references
- Paths are canonicalized before storage to avoid duplicates
- The CLI normalizes paths before they are stored in the mapping
- Complex relative paths (../../a/../b/file.txt) must resolve correctly

Path handling bugs are common. These tests ensure various path formats
all work correctly.


.. _example_mv_test_19_1:

Relative path with ./
~~~~~~~~~~~~~~~~~~~~~

A file named with ./ is set and read back

**Set metadata:**

.. code-block:: console

   $ fae "./relative_test.txt" set 'relative=true'

**Get metadata:**

.. code-block:: console

   $ fae "./relative_test.txt" get relative
   true

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_1``.


.. _example_mv_test_19_2:

Parent directory reference ../
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Set through ../target.txt from a child directory, read from the parent

**Set metadata:**

.. code-block:: console

   $ fae "../target.txt" set 'parent_ref=true'

**Get metadata:**

.. code-block:: console

   $ fae target.txt get parent_ref
   true

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_19_2``.

