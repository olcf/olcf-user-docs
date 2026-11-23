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

19.1 Relative path with ./


.. _example_mv_test_19_2:

Parent directory reference ../
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

19.2 Parent directory reference ../

