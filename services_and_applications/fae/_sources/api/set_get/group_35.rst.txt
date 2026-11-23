.. _examples_set_get_group_35:

Missing Key Exit Code and Output
================================

Tests that 'get' signals an absent key through its exit code and keeps
stdout clean, so scripts can test for presence without parsing output.

DESIGN DECISIONS:

- A key that exists exits 0 and prints its value on stdout.
- A key that does not exist exits 3 (NOT\_FOUND). Nothing is printed on
  stdout or stderr. This follows grep: 0 = found, 3 = nothing found,
  1 = error.

- A file with no metadata at all is silently skipped. If it is the only file,
  the command exits 3 with no output, whether a KEY was given or not.

- A stored null is a VALUE. It prints 'null' and exits 0. Absence and null
  are never conflated.

- A key that has been removed with 'rm' is absent again and exits 3.
- An out-of-bounds array index, or a property looked up on a missing or
  scalar element, is absence: exit 3, nothing on stdout.

- Across several files, at least one hit exits 0 and prints only the hits
  as a JSON array; misses are silently skipped. No hits at all exits 3
  with no output (no empty '[ ]' is printed).

- stdout is reserved for values and stderr for actual errors; an ordinary miss
  produces no prose on either stream.

- -v (verbose) is the way to be told why nothing was printed: the missing key
  or the absence of metadata is named on stderr, and the exit code is still
  3.


.. _example_set_get_test_35_1:

Existing key exits 0
~~~~~~~~~~~~~~~~~~~~

A key that exists prints its value and exits 0

**Set metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" set 'exists="yes"'

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get exists; echo "exit=$?"
   "yes"
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_1``.


.. _example_set_get_test_35_2:

Missing key exits NOT\_FOUND
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A key that does not exist produces no output and exits 3

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get missing; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_2``.


.. _example_set_get_test_35_3:

Missing key with leading dot
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.missing behaves the same as missing

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get .missing; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_3``.


.. _example_set_get_test_35_4:

Missing nested key under existing object
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

config exists but config.nope does not

**Set metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" set 'config.debug=true'

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get config.nope; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_4``.


.. _example_set_get_test_35_5:

Property lookup on a scalar value
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

exists is a string, so exists.deeper is absent

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get exists.deeper; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_5``.


.. _example_set_get_test_35_6:

Stored null is a value, exits 0
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A key explicitly set to null prints null and exits 0; it is not a miss

**Set metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" set 'empty=null'

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get empty; echo "exit=$?"
   null
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_6``.


.. _example_set_get_test_35_7:

Removed key exits NOT\_FOUND
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

After 'rm', the key is absent again

**Set metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" set 'temp="gone soon"'; fae "exit_codes.txt" rm temp

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get temp; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_7``.


.. _example_set_get_test_35_8:

Out-of-bounds array index
~~~~~~~~~~~~~~~~~~~~~~~~~

nums has three elements; nums[10] is absent

**Set metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" set 'nums=[1,2,3]'

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get 'nums[10]'; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_8``.


.. _example_set_get_test_35_9:

In-bounds array index exits 0
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

nums[1] is present and prints its value

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get 'nums[1]'; echo "exit=$?"
   2
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_9``.


.. _example_set_get_test_35_10:

Property of missing array element
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

people has one element; people[5].name is absent

**Set metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" set 'people=[{"name": "bob"}]'

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get 'people[5].name'; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_10``.


.. _example_set_get_test_35_11:

Missing property of existing array element
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

people[0] exists but has no age

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get 'people[0].age'; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_11``.


.. _example_set_get_test_35_12:

No metadata, key requested
~~~~~~~~~~~~~~~~~~~~~~~~~~

A file with no metadata is silently skipped and exits 3

**Get metadata:**

.. code-block:: console

   $ fae "no_metadata.txt" get anything; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_12``.


.. _example_set_get_test_35_13:

No metadata, whole document requested
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Same without a KEY: nothing to print, exit 3

**Command:**

.. code-block:: console

   $ fae "no_metadata.txt" get; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_13``.


.. _example_set_get_test_35_14:

Multiple files, one hit
~~~~~~~~~~~~~~~~~~~~~~~

One file has the key: exit 0, only the hit is printed, and the miss is silently skipped

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" "other.txt" get only_here; echo "exit=$?"
   [
       {
           "other.txt": 1
       }
   ]
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_14``.


.. _example_set_get_test_35_15:

Multiple files, no hits
~~~~~~~~~~~~~~~~~~~~~~~

No file has the key: exit 3 with no output

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" "other.txt" get nowhere; echo "exit=$?"
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_15``.


.. _example_set_get_test_35_16:

Multiple files, one without metadata
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The file without metadata is silently skipped; the hit still exits 0

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" "no_metadata.txt" get exists; echo "exit=$?"
   [
       {
           "exit_codes.txt": "yes"
       }
   ]
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_16``.


.. _example_set_get_test_35_17:

Miss keeps stdout empty for pipelines
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With stderr discarded, a miss produces zero bytes on stdout

**Get metadata:**

.. code-block:: console

   $ fae "exit_codes.txt" get missing 2>/dev/null | wc -c | tr -d ' '; echo "exit=$?"
   0
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_17``.


.. _example_set_get_test_35_18:

Exit code drives a shell presence check
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A script can branch on the exit code without parsing output

**Get metadata:**

.. code-block:: console

   $ a=$(fae "exit_codes.txt" get exists >/dev/null 2>&1 && echo present || echo absent);      b=$(fae "exit_codes.txt" get missing >/dev/null 2>&1 && echo present || echo absent);      echo "[\"$a\",\"$b\"]"; echo "exit=$?"
   ["present","absent"]
   exit=0

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_18``.


.. _example_set_get_test_35_19:

With -v, a missing key is named on stderr
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

get -v reports why it printed nothing: the key that was not found, with the file, and still exits 3

**Get metadata:**

.. code-block:: console

   $ fae exit_codes.txt get -v missing 2>&1; echo "exit=$?"
   ERROR exit_codes.txt: key '.missing' not found
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_19``.


.. _example_set_get_test_35_20:

With -v, a file with no metadata says so
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

get -v on a file that has no metadata at all reports that, and exits 3

**Get metadata:**

.. code-block:: console

   $ fae no_metadata.txt get -v 2>&1; echo "exit=$?"
   ERROR no_metadata.txt: no metadata
   exit=3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_35_20``.

