.. _examples_find_group_22:

Forward-Slash Keys
==================

Tests find conditions whose PATH contains '/',
datasets whose variable and attribute names use '/' as a hierarchical separator
(e.g. 'trainset/energy\_per\_atom').

DESIGN DECISIONS:

- A condition path may contain a bare '/' segment, e.g.
  find 'variables.trainset/energy\_per\_atom.single\_value==true'

- The quoted segment form (variables."trainset/energy\_per\_atom".value) must
  continue to work for backward compatibility

- Numeric comparison operators (>=, <) work against '/'-keyed paths; the '/' in
  the path must not interfere with operator/value parsing

This group adds '/'-containing metadata to the standard fixture files (file1,
file2, file3) and queries on those keys. file1 and file2 hold single\_value=true
with differing energies; file3 holds single\_value=false. This lets each
assertion separate matching from non-matching files.


.. _example_find_test_22_1:

Equality on slashed key (unquoted path)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Find files where a '/'-containing key equals true, path segment unquoted

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'variables.trainset/energy_per_atom.single_value==true'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_22_1``.


.. _example_find_test_22_2:

Equality on slashed key (quoted segment)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Same query using the quoted segment form for backward compatibility

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'variables."trainset/energy_per_atom".single_value==true'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_22_2``.


.. _example_find_test_22_3:

Numeric >= on slashed key
~~~~~~~~~~~~~~~~~~~~~~~~~

Find files where a '/'-containing numeric key is >= 100

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'variables.trainset/energy_per_atom.energy>=100'
   file2.txt
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_22_3``.


.. _example_find_test_22_4:

Equality false on slashed key
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Find files where the '/'-containing key equals false

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'variables.trainset/energy_per_atom.single_value==false'
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_22_4``.


.. _example_find_test_22_5:

Non-matching slashed-key condition
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A condition no file satisfies returns empty result

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'variables.trainset/energy_per_atom.energy>1000'
   (Expected: empty)
   Correctly returned empty

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_22_5``.

