.. _examples_mv_group_7:

Rapid Sequential Moves
======================

Tests the daemon's ability to handle rapid-fire move operations without losing
data or getting into inconsistent states.

DESIGN DECISIONS:

- Events are paired by file identity and arrival time, so processing order
  does not change the result

- Multiple files moved in quick succession must all be handled
- A single file moved multiple times rapidly (bouncing) must end in correct state
- No race conditions should cause metadata loss or duplication
- Event coalescence is acceptable as long as final state is correct

Real users often move multiple files at once (e.g., drag-and-drop a selection).
The daemon must handle burst workloads gracefully without data loss.


.. _example_mv_test_7_1a:

Rapid moves - file 1
~~~~~~~~~~~~~~~~~~~~

7.1a Rapid moves - file 1

**Get metadata:**

.. code-block:: console

   $ fae repo_b/rapid1.txt get seq
   1


.. _example_mv_test_7_1b:

Rapid moves - file 2
~~~~~~~~~~~~~~~~~~~~

7.1b Rapid moves - file 2

**Get metadata:**

.. code-block:: console

   $ fae repo_b/rapid2.txt get seq
   2


.. _example_mv_test_7_1c:

Rapid moves - file 3
~~~~~~~~~~~~~~~~~~~~

7.1c Rapid moves - file 3

**Get metadata:**

.. code-block:: console

   $ fae repo_b/rapid3.txt get seq
   3


.. _example_mv_test_7_1d:

Rapid moves - source file 1 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.1d Rapid moves - source file 1 cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/rapid1.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_7_1e:

Rapid moves - source file 2 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.1e Rapid moves - source file 2 cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/rapid2.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_7_1f:

Rapid moves - source file 3 cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.1f Rapid moves - source file 3 cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/rapid3.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_7_2:

Rapid bouncing file
~~~~~~~~~~~~~~~~~~~

7.2 Rapid bouncing file

**Command:**

.. code-block:: console

   $ fae repo_a/bounce.txt get
   {
       "bounces": 0
   }


.. _example_mv_test_7_2a:

Rapid bounce - REPO\_B cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.2a Rapid bounce - REPO\_B cleaned

**Command:**

.. code-block:: console

   $ fae repo_b/bounce.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_7_2b:

Rapid bounce - REPO\_C cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.2b Rapid bounce - REPO\_C cleaned

**Command:**

.. code-block:: console

   $ fae repo_c/bounce.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_7_2c:

Rapid bounce - metadata followed the file home
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

7.2c Rapid bounce - metadata followed the file home

**Get metadata:**

.. code-block:: console

   $ fae repo_a/bounce.txt get bounces
   0

