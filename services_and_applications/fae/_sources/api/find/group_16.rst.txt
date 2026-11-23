.. _examples_find_group_16:

Nested Array Queries
====================

Tests queries against arrays nested within arrays or objects containing arrays.
This validates that array access composes with object access at arbitrary depths.

DESIGN DECISIONS:

- Array notation [] and [n] can appear at any level of a path
- company.departments[].employees[].level - multiple array traversals
- departments[0].employees[] - specific outer, iterate inner
- departments[].employees[0] - iterate outer, specific inner
- All combinations should work correctly
- Semantics: 'any' at each [] level (existential quantifier chaining)

Complex nested structures are common in real data (org charts, configurations,
API responses). The query language must handle them without special-casing.


.. _example_find_test_16_1:

Nested array iteration
~~~~~~~~~~~~~~~~~~~~~~

Iterate through nested arrays with [][]

**Find files:**

.. code-block:: console

   $ fae *.txt find 'company.departments[].employees[].level>4'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_1``.


.. _example_find_test_16_2:

Specific outer iterate inner
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Specific index on outer array, iterate inner array

**Find files:**

.. code-block:: console

   $ fae *.txt find 'company.departments[0].employees[].level>=3'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_2``.


.. _example_find_test_16_3:

Iterate outer specific inner
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Iterate outer array, specific index on inner

**Find files:**

.. code-block:: console

   $ fae *.txt find 'company.departments[].employees[0].level==3'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_3``.


.. _example_find_test_16_4:

Specific both indices
~~~~~~~~~~~~~~~~~~~~~

Specific indices on both outer and inner arrays

**Find files:**

.. code-block:: console

   $ fae *.txt find 'company.departments[0].employees[1].level==5'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_4``.


.. _example_find_test_16_5:

Nested array string
~~~~~~~~~~~~~~~~~~~

String comparison on nested array property

**Find files:**

.. code-block:: console

   $ fae *.txt find 'company.departments[].name=="Sales"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_5``.


.. _example_find_test_16_6:

Nested array no match
~~~~~~~~~~~~~~~~~~~~~

Query on nested array with no matches

**Find files:**

.. code-block:: console

   $ fae *.txt find 'company.departments[].employees[].level>10'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_16_6``.

