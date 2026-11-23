.. _examples_mv_group_4:

Move to Third Repo (Chain Moves)
================================

Tests chain moves where files traverse multiple repositories (A->B->C) and
direct moves between non-adjacent repositories.

DESIGN DECISIONS:

- The daemon must handle arbitrary repo-to-repo transfers, not just pairs
- Chain moves (A->B->C) should preserve all original metadata
- Each hop in the chain must clean up the intermediate repo's metadata
- Direct moves (A->C skipping B) must work identically to adjacent moves
- No special 'home repo' concept - all repos are equal peers

This validates that the daemon's architecture is truly peer-to-peer and doesn't
assume any particular topology or ordering of repositories.


.. _example_mv_test_4_1a:

Chain move A->B
~~~~~~~~~~~~~~~

4.1a Chain move A->B

**Command:**

.. code-block:: console

   $ fae repo_b/chain.txt get
   {
       "origin": "repo_a",
       "moves": 0
   }


.. _example_mv_test_4_1a2:

Chain A->B - source A cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

4.1a2 Chain A->B - source A cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/chain.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_4_1b:

Chain move B->C
~~~~~~~~~~~~~~~

4.1b Chain move B->C

**Command:**

.. code-block:: console

   $ fae repo_c/chain.txt get
   {
       "origin": "repo_a",
       "moves": 0
   }


.. _example_mv_test_4_1c:

Origin preserved through chain
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

4.1c Origin preserved through chain

**Get metadata:**

.. code-block:: console

   $ fae repo_c/chain.txt get origin
   "repo_a"


.. _example_mv_test_4_1d:

Chain B->C - source B cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

4.1d Chain B->C - source B cleaned

**Command:**

.. code-block:: console

   $ fae repo_b/chain.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_4_2a:

Direct move A->C
~~~~~~~~~~~~~~~~

4.2a Direct move A->C

**Command:**

.. code-block:: console

   $ fae repo_c/direct.txt get
   {
       "path": "direct"
   }


.. _example_mv_test_4_2b:

Direct move value preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~

4.2b Direct move value preserved

**Get metadata:**

.. code-block:: console

   $ fae repo_c/direct.txt get path
   "direct"


.. _example_mv_test_4_2c:

Direct A->C - source A cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

4.2c Direct A->C - source A cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/direct.txt get; echo "exit=$?"
   exit=3

