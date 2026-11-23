Find
====

FAE provides sophisticated query capabilities for finding files based on their metadata.

The ``find`` Command
--------------------

Searches for files matching metadata criteria.

Basic Syntax
^^^^^^^^^^^^

.. code-block:: console

   $ fae <directory> find '<query>'

Recursive search:

.. code-block:: console

   $ fae <directory> -r find '<query>'

Query Syntax
------------

FAE supports both quoted and non-quoted query arguments for the ``find`` command. 
Quoted queries are useful when including spaces or special characters, while 
non-quoted queries allow users to take advantage of shell tab completion for 
metadata keys and file paths.

Comparison Operators
^^^^^^^^^^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 30 50

   * - Operator
     - Description
     - Example
   * - ``==``
     - Equal to
     - ``.status == "complete"``
   * - ``!=``
     - Not equal to
     - ``.status != "failed"``
   * - ``<``
     - Less than
     - ``.temperature < 300``
   * - ``<=``
     - Less than or equal
     - ``.temperature <= 300``
   * - ``>``
     - Greater than
     - ``.temperature > 273.15``
   * - ``>=``
     - Greater than or equal
     - ``.count >= 10``

Logical Operators
^^^^^^^^^^^^^^^^^

.. list-table::
   :header-rows: 1
   :widths: 20 30 50

   * - Operator
     - Description
     - Example
   * - ``and``
     - Logical AND
     - ``.temp > 300 and .pressure < 100``
   * - ``or``
     - Logical OR
     - ``.status == "pass" or .status == "skip"``
   * - ``not``
     - Logical NOT
     - ``not .validated``

Key Access Notation
^^^^^^^^^^^^^^^^^^^

**Dot notation** for nested keys:

.. code-block:: console

   $ fae . -r find '.experiment.parameters.temperature > 300'
   $ fae . -r find .experiment.parameters.temperature \> 300

**Bracket notation** for special characters or array indices:

.. code-block:: console

   $ fae . -r find '.["special-key"] == "value"'
   $ fae . -r find .["special-key"] == "value"
   $ fae . -r find '.measurements[0] > 10'
   $ fae . -r find .measurements[0] \> 10

Parentheses for Grouping
^^^^^^^^^^^^^^^^^^^^^^^^

Use parentheses to control evaluation order:

.. code-block:: console

   $ fae . -r find '(.temp > 300 and .pressure < 100) or .override == true'
   $ fae . -r find \( .temp \> 300 and .pressure \< 100 \) or .override == true

Performance Considerations
--------------------------

FAE uses asynchronous I/O for query operations, enabling efficient searches even across large repositories. The ``.fae`` directory structure is optimized for metadata retrieval without requiring file content access.

For extremely large datasets, consider:

1. Using more specific directory paths rather than searching from root
2. Adding indexed metadata keys (future feature)
3. Packaging ``.fae`` repositories separately from data for remote queries
