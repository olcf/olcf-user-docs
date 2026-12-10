.. _examples_set_get_group_26:

Complex Pipe Chains
===================

Tests multi-step pipe chains combining multiple transformations.

DESIGN DECISIONS:

- Multiple jq transformations can be chained
- Command outputs can be assembled into JSON and piped
- Round-trip transformations (get | transform | set back) work
- Multiple files can be merged via piping
- Filtering and extraction work in pipe chains

These tests demonstrate advanced workflows that power users need:
aggregation, transformation, and multi-file operations.


.. _example_set_get_test_26_1:

Pipe through jq transformation
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Transform data with jq calculations

**Command:**

.. code-block:: console

   $ echo '{"a": 1, "b": 2, "c": 3}' | jq '{sum: (.a + .b + .c)}' | fae pipe_chain.txt set

**Get metadata:**

.. code-block:: console

   $ fae pipe_chain.txt get sum
   6

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_26_1``.


.. _example_set_get_test_26_2:

Build JSON from commands
~~~~~~~~~~~~~~~~~~~~~~~~

Construct JSON from shell command outputs

**Command:**

.. code-block:: console

   $ echo "one two three" > pipe_build.txt

**Command:**

.. code-block:: console

   $ printf '{"name": "%s", "words": %s}\n' "$(basename pipe_build.txt .txt)" "$(wc -w < pipe_build.txt | tr -d ' ')" | fae pipe_build.txt set

**Command:**

.. code-block:: console

   $ fae pipe_build.txt get
   {
       "name": "pipe_build",
       "words": 3
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_26_2``.


.. _example_set_get_test_26_3:

Round-trip transformation
~~~~~~~~~~~~~~~~~~~~~~~~~

Get, transform, and set back to same file

**Set metadata:**

.. code-block:: console

   $ fae pipe_round_trip.txt set '{"value": 10}'

**Get metadata:**

.. code-block:: console

   $ fae pipe_round_trip.txt get | jq '.value = .value * 2' | fae pipe_round_trip.txt set

**Get metadata:**

.. code-block:: console

   $ fae pipe_round_trip.txt get value
   20

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_26_3``.


.. _example_set_get_test_26_4:

Merge two files via pipe
~~~~~~~~~~~~~~~~~~~~~~~~

Combine metadata from two files into one

**Set metadata:**

.. code-block:: console

   $ fae pipe_merge1.txt set '{"from_file1": "data1"}'

**Set metadata:**

.. code-block:: console

   $ fae pipe_merge2.txt set '{"from_file2": "data2"}'

**Command:**

.. code-block:: console

   $ jq -s '.[0] * .[1]' <(fae pipe_merge1.txt get) <(fae pipe_merge2.txt get) | fae pipe_merged.txt set

**Command:**

.. code-block:: console

   $ fae pipe_merged.txt get
   {
       "from_file1": "data1",
       "from_file2": "data2"
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_26_4``.


.. _example_set_get_test_26_5:

Filter array via pipe
~~~~~~~~~~~~~~~~~~~~~

Use jq to filter array elements

**Set metadata:**

.. code-block:: console

   $ fae pipe_filter.txt set '{"numbers": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}'

**Get metadata:**

.. code-block:: console

   $ fae pipe_filter.txt get numbers | jq '{filtered: [.[] | select(. > 5)]}' | fae pipe_filtered.txt set

**Get metadata:**

.. code-block:: console

   $ fae pipe_filtered.txt get filtered
   [
       6,
       7,
       8,
       9,
       10
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_26_5``.


.. _example_set_get_test_26_6:

Extract and reformat via pipe
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Restructure data using jq

**Set metadata:**

.. code-block:: console

   $ fae pipe_extract.txt set '{"person": {"firstName": "John", "lastName": "Doe", "age": 30}}'

**Get metadata:**

.. code-block:: console

   $ fae pipe_extract.txt get person | jq '{fullName: (.firstName + " " + .lastName), age}' | fae pipe_reformatted.txt set

**Get metadata:**

.. code-block:: console

   $ fae pipe_reformatted.txt get fullName
   "John Doe"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_26_6``.

