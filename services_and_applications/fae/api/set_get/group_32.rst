.. _examples_set_get_group_32:

Forward-Slash Keys
==================

Tests metadata keys containing '/', as a hierarchical separator (e.g.
'trainset/energy\_per\_atom', 'temperature/units').

DESIGN DECISIONS:

- '/' is permitted directly inside an UNQUOTED dot-notation path segment, so
  users can write .variables.trainset/energy\_per\_atom.single\_value without
  quoting. This preserves shell tab completion, which is disabled when a path
  is wrapped in quotes.

- The QUOTED segment form (.variables."trainset/energy\_per\_atom".value) must
  continue to work for backward compatibility.

- A bare INTEGER segment is still rejected (.numbers.20 -> error); slash
  support must not weaken the rule that array indices use [N] bracket syntax.

A literal '.' cannot appear in an UNQUOTED segment: '.' is the path
delimiter, so .a.b is always two segments. Quote the segment to keep the dot
in the key name: ."a.b" names the single key a.b.


.. _example_set_get_test_32_1:

Bare slashed key, boolean (unquoted)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Set a boolean on a '/'-containing key without quoting the segment

**Set metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" set .variables.trainset/energy_per_atom.single_value=true

**Get metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" get .variables.trainset/energy_per_atom.single_value
   true

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_1``.


.. _example_set_get_test_32_2:

Slashed key, quoted segment (backward compat)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Retrieve the same key using the quoted segment form

**Get metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" get '.variables."trainset/energy_per_atom".single_value'
   true

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_2``.


.. _example_set_get_test_32_3:

Slashed key, string value (unquoted)
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Set and retrieve a string on a '/'-containing key

**Set metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" set .variables.temperature/units="kelvin"

**Get metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" get .variables.temperature/units
   "kelvin"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_3``.


.. _example_set_get_test_32_4:

Multiple slashed segments
~~~~~~~~~~~~~~~~~~~~~~~~~

A path with more than one '/'-containing segment

**Set metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" set .group/a.sub/b.leaf=42

**Get metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" get .group/a.sub/b.leaf
   42

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_4``.


.. _example_set_get_test_32_5:

Slashed key with array index
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A '/'-containing segment combined with [N] bracket notation

**Set metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" set .data/series[0]="first"

**Get metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" get .data/series[0]
   "first"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_5``.


.. _example_set_get_test_32_6:

Slashed keys nest correctly in full object
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Verify '/' keys produce real nesting, not flat slashed keys

**Set metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" rm 2>/dev/null; fae "slash_keys.txt" set .variables.trainset/energy_per_atom.single_value=true

**Get metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" get .
   {
       "variables": {
           "trainset/energy_per_atom": {
               "single_value": true
           }
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_6``.


.. _example_set_get_test_32_7:

Bare integer segment still rejected
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A bare integer after a dot must still error (use [N]); slash support must not weaken this

**Set metadata:**

.. code-block:: console

   $ fae "slash_keys.txt" set .numbers.20="x"; echo "exit=$?"
   ERROR Invalid query syntax pattern: '.numbers.20' naked numeric values in dot key notation are unsupported.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_32_7``.

