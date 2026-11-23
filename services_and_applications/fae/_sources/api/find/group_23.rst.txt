.. _examples_find_group_23:

Parentheses for Operator Precedence
===================================

Tests parentheses for controlling evaluation order in compound queries. Without
parentheses, AND binds tighter than OR (standard boolean algebra).

DESIGN DECISIONS:

- Default precedence: AND > OR (like most programming languages)
- Parentheses () can override default precedence
- Nested parentheses are supported for complex expressions
- Parentheses group conditions, not values
- Evaluation is left-to-right within same precedence level

Examples of precedence:

- 'A or B and C' is evaluated as 'A or (B and C)'
- '(A or B) and C' groups the OR first
- '((A and B) or (C and D))' creates complex groupings

This enables precise control over query logic for complex filtering scenarios.


.. _example_find_test_23_1:

Parentheses OR before AND
~~~~~~~~~~~~~~~~~~~~~~~~~

Use parentheses to group OR: (red OR blue) AND large

**Find files:**

.. code-block:: console

   $ fae precedence_test_dir/*.txt find '(color=="red" or color=="blue") and size=="large"'
   precedence_test_dir/item1.txt
   precedence_test_dir/item2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_23_1``.


.. _example_find_test_23_2:

Parentheses AND before OR
~~~~~~~~~~~~~~~~~~~~~~~~~

Use parentheses to group AND: red OR (blue AND small)

**Find files:**

.. code-block:: console

   $ fae precedence_test_dir/*.txt find 'color=="red" or (color=="blue" and size=="small")'
   precedence_test_dir/item1.txt
   precedence_test_dir/item3.txt
   precedence_test_dir/item4.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_23_2``.


.. _example_find_test_23_4:

Nested parentheses
~~~~~~~~~~~~~~~~~~

Nested parentheses: ((red AND large) OR (blue AND small))

**Find files:**

.. code-block:: console

   $ fae precedence_test_dir/*.txt find '((color=="red" and size=="large") or (color=="blue" and size=="small"))'
   precedence_test_dir/item1.txt
   precedence_test_dir/item4.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_23_4``.


.. _example_find_test_23_11:

Parentheses narrow to empty
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Parentheses can narrow results to empty set

**Find files:**

.. code-block:: console

   $ fae precedence_test_dir/*.txt find '(color=="red" and color=="blue") and size=="large"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_23_11``.

