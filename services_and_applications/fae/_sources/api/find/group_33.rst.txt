.. _examples_find_group_33:

The order find prints results in
================================

Tests the order of find's results.

DESIGN DECISIONS:

- Results are not sorted by name: in a small repository they come in the
  order the files were first given metadata

- The order is the same every time the same search is run, with or without
  the search cache (FAE\_FIND\_CACHE=0)

- For alphabetical order, pipe the output through sort

The files are given metadata in the order b.txt, a.txt, c.txt.


.. _example_find_test_33_1:

Results come in the order files were given metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

b.txt, then a.txt, then c.txt were given metadata, and find lists them in that order, not alphabetically

**Set metadata:**

.. code-block:: console

   $ fae b.txt set 'k=1'

**Set metadata:**

.. code-block:: console

   $ fae a.txt set 'k=1'

**Set metadata:**

.. code-block:: console

   $ fae c.txt set 'k=1'

**Find files:**

.. code-block:: console

   $ fae . -r find 'k'
   b.txt
   a.txt
   c.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_33_1``.


.. _example_find_test_33_2:

The same search gives the same order again
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Running the search a second time lists the files in the same order

**Find files:**

.. code-block:: console

   $ fae . -r find 'k'
   b.txt
   a.txt
   c.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_33_2``.


.. _example_find_test_33_3:

The order does not depend on the search cache
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With the cache turned off, the order is the same

**Find files:**

.. code-block:: console

   $ FAE_FIND_CACHE=0 fae . -r find 'k'
   b.txt
   a.txt
   c.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_33_3``.


.. _example_find_test_33_4:

Pipe through sort for alphabetical order
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

sort puts the results in alphabetical order

**Find files:**

.. code-block:: console

   $ fae . -r find 'k' | sort
   a.txt
   b.txt
   c.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_33_4``.

