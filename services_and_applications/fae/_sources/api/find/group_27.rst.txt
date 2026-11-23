.. _examples_find_group_27:

Array Traversal Rules and Find-Cache Equivalence
================================================

Tests that a plain path steps through objects only, and that the find cache
returns exactly what an uncached search returns.

These two things are tested together because one exposed the other. The cache
indexes '.a.b' and '.a[].b' as the distinct paths they are, so when the
evaluator quietly descended through arrays for a bare path, cached and uncached
find disagreed. Every array query anyone had thought to write already had its
brackets, so nothing caught it.

DESIGN DECISIONS:

- A plain path steps through objects only: a.b matches {"a": {"b": 1}} and
  does NOT match {"a": [{"b": 1}]}

- Reaching into an array is spelled out: a[].b iterates it, a[n].b indexes it
- Each [] descends exactly one array level, so [[{...}]] needs a[][].b
- Naming an array is not the same as descending into it: a.b still matches when
  b IS an array, because the path stops there

- The cache is an optimization and never an authority: for any query it must
  return exactly what the uncached search returns, and may only be faster

The cache/no-cache comparison is a DIFFERENTIAL check -- the uncached path is
the oracle, rather than a hand-written expected set. Hand-written expectations
are what let the array-descent bug through in the first place, so these
assertions derive their expectation from a second execution of fae itself.

A stale cache silently falls back to the uncached path, which would make both
sides run the same code and agree for the wrong reason. So every differential
block rebuilds the cache and asserts it is fresh before querying.


.. _example_find_test_27_1:

Bare path matches an object
~~~~~~~~~~~~~~~~~~~~~~~~~~~

A plain path steps through objects, which must keep working

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b' 2>/dev/null
   file1.txt
   subdir1/file4.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_1``.


.. _example_find_test_27_2:

Bare path does not enter an array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nest.a.b == 1 must match the OBJECT shape and not the array-nested one, so

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b == 1' 2>/dev/null
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_2``.


.. _example_find_test_27_3:

Iteration enters the array
~~~~~~~~~~~~~~~~~~~~~~~~~~

nest.a[].b reaches into a one-deep array

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a[].b' 2>/dev/null
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_3``.


.. _example_find_test_27_4:

Index enters the array
~~~~~~~~~~~~~~~~~~~~~~

idx.a[0].b addresses a specific element

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'idx.a[0].b == 1' 2>/dev/null
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_4``.


.. _example_find_test_27_5:

Each bracket is one array level
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A doubly nested array needs two brackets, not one

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a[][].b' 2>/dev/null
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_5``.


.. _example_find_test_27_6:

One bracket is not enough for two levels
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nest.a[].b must not reach through [[{...}]]

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a[].b == 1' 2>/dev/null | grep file3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_6``.


.. _example_find_test_27_7:

Cache is fresh before differential tests
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fresh

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_7``.


.. _example_find_test_27_8:

Bare path through an object
~~~~~~~~~~~~~~~~~~~~~~~~~~~

The cache must agree on the path shape it indexes directly

**Find files:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae find_test_dir -r find 'nest.a.b' 2>/dev/null

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b' 2>/dev/null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_8``.


.. _example_find_test_27_9:

Bare path against array-nested data
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The exact disagreement that motivated this group

**Find files:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae find_test_dir -r find 'nest.a.b == 1' 2>/dev/null

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b == 1' 2>/dev/null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_9``.


.. _example_find_test_27_10:

Explicit iteration
~~~~~~~~~~~~~~~~~~

Bracketed paths must agree too, so a fix cannot just break bare paths

**Find files:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae find_test_dir -r find 'nest.a[].b' 2>/dev/null

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a[].b' 2>/dev/null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_10``.


.. _example_find_test_27_11:

Doubly nested iteration
~~~~~~~~~~~~~~~~~~~~~~~

Two array levels

**Find files:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae find_test_dir -r find 'nest.a[][].b' 2>/dev/null

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a[][].b' 2>/dev/null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_11``.


.. _example_find_test_27_12:

Ancestor key existence
~~~~~~~~~~~~~~~~~~~~~~

A prefix of a stored key must still find its descendants

**Find files:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae find_test_dir -r find 'nest' 2>/dev/null

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest' 2>/dev/null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_12``.


.. _example_find_test_27_13:

Existing fixture array query
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The standard tags[] fixture, to catch collateral damage

**Find files:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae find_test_dir -r find 'tags[]=="sweet"' 2>/dev/null

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'tags[]=="sweet"' 2>/dev/null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_13``.


.. _example_find_test_27_14:

Query matching nothing
~~~~~~~~~~~~~~~~~~~~~~

An empty result must be empty both ways

**Find files:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae find_test_dir -r find 'nest.a.b == 999' 2>/dev/null

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b == 999' 2>/dev/null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_14``.


.. _example_find_test_27_15:

Cache reports stale after a write
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: stale

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_15``.


.. _example_find_test_27_16:

Stale cache still returns correct results
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A stale cache must fall back, never hide a newly written file

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b == 42' 2>/dev/null
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_16``.


.. _example_find_test_27_17:

Cache is fresh again after rebuild
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: fresh

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_17``.


.. _example_find_test_27_18:

Rebuilt cache sees the new file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

After a rebuild the fast path must return the same answer

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b == 42' 2>/dev/null
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_18``.


.. _example_find_test_27_19:

Answers survive cache removal
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With no cache at all, find must still be correct

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a.b' 2>/dev/null
   file1.txt
   subdir1/file4.txt
   subdir2/file6.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_19``.


.. _example_find_test_27_20:

Bracketed query survives cache removal
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The uncached path must honour the same traversal rule

**Find files:**

.. code-block:: console

   $ fae find_test_dir -r find 'nest.a[].b' 2>/dev/null
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_20``.

