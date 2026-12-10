.. _examples_find_group_4:

Array Queries
=============

Tests basic array querying using the iteration syntax []. Arrays are a common
data structure for tags, categories, and multi-valued attributes.

DESIGN DECISIONS:

- Empty brackets [] iterate over all array elements (existential quantifier)
- A query like 'tags[]=="red"' matches if ANY element equals 'red'
- This 'any match' semantic is intuitive for common use cases like tag searching
- The [] syntax is intentionally similar to jq and other JSON query languages
- Array iteration can be combined with nested object access (covered in later tests)

The design prioritizes the common case: 'does this file have a tag X?' rather
than requiring users to know array indices upfront.


.. _example_find_test_4_1:

Array contains value
~~~~~~~~~~~~~~~~~~~~

Find files where tags array contains 'red' using [] iterator syntax

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'tags[]=="red"'
   file1.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_1``.


.. _example_find_test_4_2:

Array contains multiple matches
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Find files where tags array contains 'sweet' - matches multiple files

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'tags[]=="sweet"'
   file1.txt
   file2.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_2``.


.. _example_find_test_4_3:

Array contains no match
~~~~~~~~~~~~~~~~~~~~~~~

Search for value not in any array returns empty

**Find files:**

.. code-block:: console

   $ fae *.txt *.json find 'tags[]=="sour"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_3``.

