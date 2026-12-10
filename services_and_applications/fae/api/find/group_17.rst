.. _examples_find_group_17:

Name Binding in Array Queries
=============================

Tests variable binding in array queries to ensure multiple conditions apply to
the SAME array element. This solves the 'correlated subquery' problem.

DESIGN DECISIONS:

- [x] where x is an identifier creates a named binding
- Using the same binding name in multiple conditions correlates them
- 'people[x].age>30 and people[x].dept=="Eng"' - same person must match both
- Without binding: 'people[].age>30 and people[].dept=="Eng"' - can be different people
- Different binding names ([x] vs [y]) explicitly allow different elements
- Binding names are arbitrary identifiers (x, i, item, person, etc.)

This is crucial for queries like 'find files with a person over 30 in Engineering'
vs 'find files with someone over 30 AND someone in Engineering' (possibly different).


.. _example_find_test_17_1:

Name binding same element
~~~~~~~~~~~~~~~~~~~~~~~~~

Name binding [x] ensures SAME element satisfies all conditions

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>30 and people[x].department=="Engineering"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_1``.


.. _example_find_test_17_2:

Name binding strict match
~~~~~~~~~~~~~~~~~~~~~~~~~

Name binding prevents false positives from different elements

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>=35 and people[x].department=="Engineering"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_2``.


.. _example_find_test_17_3:

Name binding strings
~~~~~~~~~~~~~~~~~~~~

Name binding works with string comparisons on both sides

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].name=="Frank" and people[x].department=="Management"'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_3``.


.. _example_find_test_17_4:

Name binding no single match
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Returns empty when no single element satisfies both conditions

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>40 and people[x].department=="Engineering"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_4``.


.. _example_find_test_17_5:

Name binding with OR
~~~~~~~~~~~~~~~~~~~~

Name binding works with OR operator

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].name=="Alice" or people[x].age>40'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_5``.


.. _example_find_test_17_6:

Multiple bindings x and y
~~~~~~~~~~~~~~~~~~~~~~~~~

Different variable names [x] and [y] bind to different elements

**Find files:**

.. code-block:: console

   $ fae *.txt find 'teams[x].name=="Alpha" and teams[y].name=="Beta"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_6``.


.. _example_find_test_17_7:

Name binding range
~~~~~~~~~~~~~~~~~~

Name binding for range query (between values)

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>=25 and people[x].age<=35'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_7``.


.. _example_find_test_17_8:

Three conditions binding
~~~~~~~~~~~~~~~~~~~~~~~~

Name binding with three conditions on same element

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>20 and people[x].age<40 and people[x].department=="Engineering"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_8``.


.. _example_find_test_17_9:

Binding with recursive
~~~~~~~~~~~~~~~~~~~~~~

Name binding works with recursive search

**Find files:**

.. code-block:: console

   $ fae "find_test_dir" -r find 'people[x].age>30 and people[x].department=="Engineering"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_9``.


.. _example_find_test_17_10:

Nested array binding
~~~~~~~~~~~~~~~~~~~~

Name binding in nested array context

**Find files:**

.. code-block:: console

   $ fae *.txt find 'company.departments[d].employees[e].level>2 and company.departments[d].employees[e].name=="John"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_10``.


.. _example_find_test_17_11:

Binding enforces same element
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Binding prevents match when conditions true for DIFFERENT elements

**Find files:**

.. code-block:: console

   $ fae "file3.json" find 'items[x].color=="red" and items[x].size==20'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_11``.


.. _example_find_test_17_12:

Without binding separate iteration
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Without binding, separate [] iterations match independently

**Find files:**

.. code-block:: console

   $ fae "file3.json" find 'items[].color=="red" and items[].size==20'
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_12``.


.. _example_find_test_17_13:

Binding with inequality
~~~~~~~~~~~~~~~~~~~~~~~

Name binding works with != operator

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].department!="Intern" and people[x].age<30'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_13``.


.. _example_find_test_17_14:

Binding preserves context
~~~~~~~~~~~~~~~~~~~~~~~~~

Binding preserves element context across complex expressions

**Find files:**

.. code-block:: console

   $ fae *.txt find 'products[p].price>75 and products[p].stock>25'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_14``.


.. _example_find_test_17_15a:

Variable name i
~~~~~~~~~~~~~~~

Binding works with variable name 'i'

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[i].age>30 and people[i].department=="Engineering"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_15a``.


.. _example_find_test_17_15b:

Variable name item
~~~~~~~~~~~~~~~~~~

Binding works with variable name 'item'

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[item].age>30 and people[item].department=="Engineering"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_15b``.


.. _example_find_test_17_15c:

Variable name elem
~~~~~~~~~~~~~~~~~~

Binding works with variable name 'elem'

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[elem].age>30 and people[elem].department=="Engineering"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_15c``.


.. _example_find_test_17_16:

Binding OR other condition
~~~~~~~~~~~~~~~~~~~~~~~~~~

OR between a binding condition and an unrelated one matches either side

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>40 or name=="carrot"'
   file2.txt
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_16``.


.. _example_find_test_17_17:

Other condition OR binding
~~~~~~~~~~~~~~~~~~~~~~~~~~

Operand order does not matter

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'name=="carrot" or people[x].age>40'
   file2.txt
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_17``.


.. _example_find_test_17_18:

Binding group OR other condition
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

AND binds tighter than OR: (one person over 30 in Engineering) or banana

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>30 and people[x].department=="Engineering" or name=="banana"'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_17_18``.

