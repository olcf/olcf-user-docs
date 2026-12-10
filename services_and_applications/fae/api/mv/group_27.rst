.. _examples_mv_group_27:

Overwriting a tracked file with an untracked one
================================================

Tests what happens to metadata when an untracked file is moved over a
tracked one with plain mv, and no daemon is watching.

DESIGN DECISIONS:

- Metadata belongs to the path: the file now at results.csv has the old
  file's metadata, although its contents are new

- fae status reports nothing: the path is tracked and present, which is all
  it checks without --rehash

- To start the new file afresh, remove the old metadata with rm

This is the case to know about when a script writes results to a temporary
file and moves it into place.


.. _example_mv_test_27_1:

An untracked file moved over a tracked one keeps the old metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

results.csv has metadata; new\_data.csv, with new contents, is moved over it; get shows the old metadata

**Command:**

.. code-block:: console

   $ echo "run 1 results" > results.csv

**Set metadata:**

.. code-block:: console

   $ fae results.csv set 'run="run1"'

**Set metadata:**

.. code-block:: console

   $ fae results.csv set 'status="validated"'

**Command:**

.. code-block:: console

   $ echo "run 2 results" > new_data.csv

**Command:**

.. code-block:: console

   $ mv new_data.csv results.csv

**Command:**

.. code-block:: console

   $ fae results.csv get
   {
       "run": "run1",
       "status": "validated"
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_1``.


.. _example_mv_test_27_2:

fae status reports nothing wrong
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The path is tracked and present, so status counts it and reports no problem

**Command:**

.. code-block:: console

   $ fae status
   Repository
       overwrite_test
   Sharing
       declared   private
       effective  you only           in sync
   Daemon Service Health (<host>)
       STOPPED
   Metadata
       1 tracked, 1 present
   Cache
       absent — run `fae cache build` to create it

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_2``.


.. _example_mv_test_27_3:

rm removes the old metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~

fae results.csv rm removes the document; get then finds nothing and exits 3

**Command:**

.. code-block:: console

   $ fae results.csv rm

**Command:**

.. code-block:: console

   $ fae results.csv get; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_27_3``.

