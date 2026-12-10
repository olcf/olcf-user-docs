.. _examples_find_group_5:

Logical Operators
=================

Tests the logical AND and OR operators for combining multiple conditions into
compound queries. This enables complex filtering without multiple command
invocations.

DESIGN DECISIONS:

- 'and' requires BOTH conditions to be true (intersection)
- 'or' requires EITHER condition to be true (union)
- Operators are the lowercase keywords 'and' and 'or', not symbols (readability
  over brevity); uppercase AND and OR are rejected

- 'and' has higher precedence than 'or' (standard boolean algebra)
- Parentheses can override precedence (tested in group 23)
- Conditions can span different fields or the same field
- Logical operators work with all query types: strings, numbers, nested keys

The keyword-based syntax ('and'/'or') was chosen over symbols ('&&'/'||') to
avoid shell escaping issues and improve readability for non-programmers.


.. _example_find_test_5_1:

AND operator
~~~~~~~~~~~~

Combine conditions with 'and': category=fruit AND price>8

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'category=="fruit" and price>8'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_1``.


.. _example_find_test_5_2:

AND operator multiple matches
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

AND with broader conditions returns multiple files

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'category=="fruit" and price>=5'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_2``.


.. _example_find_test_5_3:

OR operator
~~~~~~~~~~~

Use 'or' to match either condition: name=apple OR name=banana

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'name=="apple" or name=="banana"'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_3``.


.. _example_find_test_5_4:

OR with different fields
~~~~~~~~~~~~~~~~~~~~~~~~

OR can combine conditions on different fields

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'price<4 or name=="apple"'
   file1.txt
   file3.json

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_4``.


.. _example_find_test_5_5:

AND with nested keys
~~~~~~~~~~~~~~~~~~~~

Combine nested key conditions with AND

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'details.color=="red" and price==10'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_5``.

