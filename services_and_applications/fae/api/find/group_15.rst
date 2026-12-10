.. _examples_find_group_15:

Array Index Queries
===================

Tests array access patterns: iteration ([]), specific indices ([0], [1]),
negative indices ([-1]), and combined element-level conditions.

DESIGN DECISIONS:

- [] iterates all elements (matches if ANY element satisfies condition)
- [n] accesses specific index (0-based, like most programming languages)
- [-1] accesses last element, [-2] second-to-last, etc. (Python-style)
- Out-of-bounds indices return no match (not an error)
- [x] with a name creates a binding for cross-condition matching (see group 17)
- Array access can be chained with object property access

This provides both simple 'contains' queries ([]) and precise positional queries
([0], [-1]) for different use cases.


.. _example_find_test_15_1:

Array iteration any > 40
~~~~~~~~~~~~~~~~~~~~~~~~

Array iteration [] matches if ANY element satisfies condition

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[].age>40'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_1``.


.. _example_find_test_15_2:

Array iteration any > 20
~~~~~~~~~~~~~~~~~~~~~~~~

Multiple files can match when any element satisfies condition

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[].age>20'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_2``.


.. _example_find_test_15_3:

Array iteration all match
~~~~~~~~~~~~~~~~~~~~~~~~~

All files match when condition is broad enough

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[].age>0'
   file1.txt
   file2.txt
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_3``.


.. _example_find_test_15_4:

Specific index [0]
~~~~~~~~~~~~~~~~~~

Access specific array index with [0] for first element

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[0].age>20'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_4``.


.. _example_find_test_15_5:

Specific index [1]
~~~~~~~~~~~~~~~~~~

Access second element with [1] index

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[1].age>30'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_5``.


.. _example_find_test_15_6:

Specific index [3]
~~~~~~~~~~~~~~~~~~

Access fourth element - only exists in file1

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[3].age<20'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_6``.


.. _example_find_test_15_7:

Index out of bounds
~~~~~~~~~~~~~~~~~~~

Index beyond array length returns no matches

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[10].age>0'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_7``.


.. _example_find_test_15_8:

Array iteration string
~~~~~~~~~~~~~~~~~~~~~~

Array iteration works with string comparison

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[].name=="Alice"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_8``.


.. _example_find_test_15_9:

Specific index string
~~~~~~~~~~~~~~~~~~~~~

Specific index with string comparison

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[0].name=="Eve"'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_9``.


.. _example_find_test_15_10:

Array with AND binding
~~~~~~~~~~~~~~~~~~~~~~

Name binding [x] ensures same element satisfies both conditions

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>10 and people[x].age<30'
   file1.txt
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_10``.


.. _example_find_test_15_11:

Negative index [-1]
~~~~~~~~~~~~~~~~~~~

Negative index [-1] accesses last element

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[-1].age>40'
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_11``.


.. _example_find_test_15_12:

Negative index multiple
~~~~~~~~~~~~~~~~~~~~~~~

Negative index can match multiple files

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'people[-1].age<15'
   file1.txt
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_12``.

