.. _examples_mv_group_6:

Complex Metadata Preservation
=============================

Tests that complex metadata structures (nested objects, arrays, special
characters, various data types) are preserved exactly through moves.

DESIGN DECISIONS:

- Metadata is stored as JSON, supporting arbitrary nesting depth
- All JSON data types must be preserved: strings, numbers, booleans, arrays, objects
- Special characters in string values must survive the transfer
- Unicode content (emoji, CJK, etc.) must be preserved byte-for-byte
- Floating-point precision must be maintained
- The transfer must be lossless - no data transformation or normalization

This ensures that users can store rich, structured metadata without worrying
about data corruption during file moves.


.. _example_mv_test_6_1a:

Nested metadata - user.name
~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.1a Nested metadata - user.name

**Get metadata:**

.. code-block:: console

   $ fae repo_b/complex.txt get user.name
   "Alice"


.. _example_mv_test_6_1b:

Nested metadata - user.email
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.1b Nested metadata - user.email

**Get metadata:**

.. code-block:: console

   $ fae repo_b/complex.txt get user.email
   "alice@example.com"


.. _example_mv_test_6_1c:

Nested metadata - preferences
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.1c Nested metadata - preferences

**Get metadata:**

.. code-block:: console

   $ fae repo_b/complex.txt get user.preferences.theme
   "dark"


.. _example_mv_test_6_1d:

Nested metadata - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.1d Nested metadata - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/complex.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_6_2a:

Special chars - message
~~~~~~~~~~~~~~~~~~~~~~~

6.2a Special chars - message

**Get metadata:**

.. code-block:: console

   $ fae repo_b/special.txt get message
   "Hello, World!"


.. _example_mv_test_6_2b:

Special chars - path
~~~~~~~~~~~~~~~~~~~~

6.2b Special chars - path

**Get metadata:**

.. code-block:: console

   $ fae repo_b/special.txt get path
   "/usr/local/bin"


.. _example_mv_test_6_2c:

Special chars - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.2c Special chars - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/special.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_6_3a:

Numeric - integer
~~~~~~~~~~~~~~~~~

6.3a Numeric - integer

**Get metadata:**

.. code-block:: console

   $ fae repo_b/types.txt get count
   100


.. _example_mv_test_6_3b:

Numeric - float
~~~~~~~~~~~~~~~

6.3b Numeric - float

**Get metadata:**

.. code-block:: console

   $ fae repo_b/types.txt get price
   19.99


.. _example_mv_test_6_3c:

Boolean - true
~~~~~~~~~~~~~~

6.3c Boolean - true

**Get metadata:**

.. code-block:: console

   $ fae repo_b/types.txt get active
   true


.. _example_mv_test_6_3d:

Boolean - false
~~~~~~~~~~~~~~~

6.3d Boolean - false

**Get metadata:**

.. code-block:: console

   $ fae repo_b/types.txt get deleted
   false


.. _example_mv_test_6_3e:

Numeric/boolean - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

6.3e Numeric/boolean - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/types.txt get; echo "exit=$?"
   exit=3

