.. _examples_set_get_group_15:

Get All Metadata
================

Tests retrieving the complete metadata object for a file.

DESIGN DECISIONS:

- 'fae file get' with no key returns entire metadata object
- All properties are included, regardless of nesting depth
- Output is valid JSON that could be piped back to set
- Useful for backup, inspection, or transfer operations
- A file with no metadata prints nothing and exits 3 (NOT\_FOUND); a file
  whose document is empty ({}) prints {}

This is the 'dump everything' operation. Combined with piping to 'set',
it enables metadata copy, backup, and bulk manipulation workflows.


.. _example_set_get_test_15_1:

Get all metadata
~~~~~~~~~~~~~~~~

Retrieve all metadata properties at once

**Command:**

.. code-block:: console

   $ fae "get_all.txt" get
   {
       "name": "test",
       "value": 123,
       "active": true
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_1``.


.. _example_set_get_test_15_2:

Get all with nested
~~~~~~~~~~~~~~~~~~~

Retrieve all metadata including nested structures

**Command:**

.. code-block:: console

   $ fae "get_all_nested.txt" get
   {
       "user": {
           "name": "Alice",
           "age": 30
       },
       "settings": {
           "theme": "dark"
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_15_2``.

