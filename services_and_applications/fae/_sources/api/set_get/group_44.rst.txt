.. _examples_set_get_group_44:

get Agrees With and Without the Find Cache
==========================================

Tests that a built find cache never changes what get returns.

When the find cache is built, get uses it to skip documents that cannot hold
the requested key. The cache records array paths without their index (.arr[]),
so a key that indexes an array (.arr[0]) has to be matched against that form.
If it is matched verbatim, no document qualifies and get prints nothing
(exit 3), even though the uncached get prints the value.

DESIGN DECISIONS:

- The cache is an optimization, never an authority: with a fresh cache, get
  returns exactly what FAE\_FIND\_CACHE=0 get returns, and may only be faster

- An array index ([0], [1]) and a property under an indexed element
  (.items[1].name) are found through the cache like any other key

- A stale cache would fall back to the uncached path and agree for the wrong
  reason, so the cache is checked fresh before any comparison


.. _example_set_get_test_44_1:

The find cache is fresh
~~~~~~~~~~~~~~~~~~~~~~~

Built after the last write, so get below really uses it

**Command:**

.. code-block:: console

   $ fae cache status find
   Find cache
       state          fresh
       verified       2 files
       files          2
       key groups     2
       unique keys    3
       value groups   2
       value ranges   6
       group size     median 1, largest 1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_44_1``.


.. _example_set_get_test_44_2:

Whole array
~~~~~~~~~~~

Control: a key naming the array itself is found through the cache

**Get metadata:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae './*' get '.arr'
   [
       {
           "arr.txt": [
               5,
               6
           ]
       }
   ]

**Get metadata:**

.. code-block:: console

   $ fae './*' get '.arr'; echo "exit=$?"
   [
       {
           "arr.txt": [
               5,
               6
           ]
       }
   ]
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_44_2``.


.. _example_set_get_test_44_3:

Array index
~~~~~~~~~~~

An indexed element is found through the cache, as it is without it

**Get metadata:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae './*' get '.arr[0]'
   [
       {
           "arr.txt": 5
       }
   ]

**Get metadata:**

.. code-block:: console

   $ fae './*' get '.arr[0]'; echo "exit=$?"
   [
       {
           "arr.txt": 5
       }
   ]
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_44_3``.


.. _example_set_get_test_44_4:

Second array index
~~~~~~~~~~~~~~~~~~

Not just index 0

**Get metadata:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae './*' get '.arr[1]'
   [
       {
           "arr.txt": 6
       }
   ]

**Get metadata:**

.. code-block:: console

   $ fae './*' get '.arr[1]'; echo "exit=$?"
   [
       {
           "arr.txt": 6
       }
   ]
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_44_4``.


.. _example_set_get_test_44_5:

Property of an indexed element
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A property under an indexed array element is found through the cache

**Get metadata:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae './*' get '.items[1].name'
   [
       {
           "arr.txt": "b"
       }
   ]

**Get metadata:**

.. code-block:: console

   $ fae './*' get '.items[1].name'; echo "exit=$?"
   [
       {
           "arr.txt": "b"
       }
   ]
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_44_5``.


.. _example_set_get_test_44_6:

Array iteration
~~~~~~~~~~~~~~~

Control: the [] form the cache stores is found

**Get metadata:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae './*' get '.items[].name'
   [
       {
           "arr.txt": [
               "a",
               "b"
           ]
       }
   ]

**Get metadata:**

.. code-block:: console

   $ fae './*' get '.items[].name'; echo "exit=$?"
   [
       {
           "arr.txt": [
               "a",
               "b"
           ]
       }
   ]
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_44_6``.

