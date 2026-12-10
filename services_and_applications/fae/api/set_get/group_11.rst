.. _examples_set_get_group_11:

Complex Nested Structures
=========================

Tests deeply nested combinations of objects and arrays representing
real-world hierarchical data.

DESIGN DECISIONS:

- Arbitrary nesting depth is supported
- Objects containing arrays containing objects is valid
- Full JSON path traversal: obj.arr[i].nested.arr2[j].value
- Complex structures can be set as a single JSON blob
- Individual values can be modified within complex structures
- Entire subtrees can be retrieved

This tests the full power of the path navigation system. Real metadata
often has this shape: a company with departments, each with employees,
each with attributes. The path syntax makes this navigable.


.. _example_set_get_test_11_1:

Complex nested structure
~~~~~~~~~~~~~~~~~~~~~~~~

Set and retrieve complex nested JSON structure

**Set metadata:**

.. code-block:: console

   $ fae "complex.txt" set '<complex_json>'

**Command:**

.. code-block:: console

   $ fae "complex.txt" get

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_1``.


.. _example_set_get_test_11_2:

Access deeply nested value
~~~~~~~~~~~~~~~~~~~~~~~~~~

Navigate through complex nested structure

**Get metadata:**

.. code-block:: console

   $ fae "complex.txt" get "company.departments[0].employees[1].name"
   "Bob"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_2``.


.. _example_set_get_test_11_3:

Set deeply nested value
~~~~~~~~~~~~~~~~~~~~~~~

Modify value deep within nested structure

**Set metadata:**

.. code-block:: console

   $ fae "complex.txt" set 'company.departments[0].employees[1].level=6'

**Get metadata:**

.. code-block:: console

   $ fae "complex.txt" get "company.departments[0].employees[1].level"
   6

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_3``.


.. _example_set_get_test_11_4:

Access nested array
~~~~~~~~~~~~~~~~~~~

Retrieve array from within nested structure

**Get metadata:**

.. code-block:: console

   $ fae "complex.txt" get "company.departments[0].employees"
   [
       {
           "name": "Alice",
           "level": 3
       },
       {
           "name": "Bob",
           "level": 6
       }
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_11_4``.

