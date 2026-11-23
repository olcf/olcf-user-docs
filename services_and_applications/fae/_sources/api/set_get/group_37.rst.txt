.. _examples_set_get_group_37:

List assignment semantics
=========================

set ASSIGNS: what you name becomes exactly what you said, and what you do
not name is untouched. A list is a value, not a container -- unless you
index into it.

THE RULE, BY EXAMPLE (stored: sim.steps=[1,2,3]):

- set sim.steps='[9]'          sim.steps IS [9]; it used to become [9,2,3]
- set sim.steps[1]=7           element 1 is 7, the others stay
- set sim.steps+=4             one more element (jq's +=: duplicates kept)
- set '{"sim": {"temp": 1}}' a document walks objects and assigns leaves,
                               so sim.steps survives

- set sim='{"temp": 1}'       names sim, so sim IS that object now

IDEMPOTENCY: every assignment form run twice leaves the same document as
run once. Only += is not idempotent, by design.

WHY: lists used to be merged element by element, which could never shrink a
list or drop a key, so storing a document twice did not mean the same thing
as storing it once. No established tool merges arrays that way: JSON Merge
Patch, jq, Helm and Ansible all treat an array as a value.


.. _example_set_get_test_37_1:

A shorter list replaces the list
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Assigning [9] over [1,2,3] stores [9], not [9,2,3]

**Set metadata:**

.. code-block:: console

   $ fae "lists.txt" set 'steps=[9]'

**Get metadata:**

.. code-block:: console

   $ fae "lists.txt" get steps
   [
       9
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_1``.


.. _example_set_get_test_37_2:

A longer list replaces the list
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Assigning three elements over one stores three

**Set metadata:**

.. code-block:: console

   $ fae "lists.txt" set 'steps=[7, 8, 9]'

**Get metadata:**

.. code-block:: console

   $ fae "lists.txt" get steps
   [
       7,
       8,
       9
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_2``.


.. _example_set_get_test_37_3:

An empty list replaces the list
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Assigning [] empties the list

**Set metadata:**

.. code-block:: console

   $ fae "lists.txt" set 'steps=[]'

**Get metadata:**

.. code-block:: console

   $ fae "lists.txt" get steps
   []

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_3``.


.. _example_set_get_test_37_4:

An index write keeps its neighbours
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

tags[1]=x changes one element

**Set metadata:**

.. code-block:: console

   $ fae "lists.txt" set 'tags[1]=x'

**Get metadata:**

.. code-block:: console

   $ fae "lists.txt" get tags
   [
       "a",
       "x",
       "c"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_4``.


.. _example_set_get_test_37_5:

An index equal to the length appends
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

tags[3]=d on three elements makes four

**Set metadata:**

.. code-block:: console

   $ fae "lists.txt" set 'tags[3]=d'

**Get metadata:**

.. code-block:: console

   $ fae "lists.txt" get tags
   [
       "a",
       "x",
       "c",
       "d"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_5``.


.. _example_set_get_test_37_6:

A negative index counts from the end
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

tags[-1]=z writes the last element

**Set metadata:**

.. code-block:: console

   $ fae "lists.txt" set 'tags[-1]=z'

**Get metadata:**

.. code-block:: console

   $ fae "lists.txt" get tags
   [
       "a",
       "x",
       "c",
       "z"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_6``.


.. _example_set_get_test_37_7:

An index past the end pads with null
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

tags[6]=q leaves nulls where nothing was said

**Set metadata:**

.. code-block:: console

   $ fae "lists.txt" set 'tags[6]=q'

**Get metadata:**

.. code-block:: console

   $ fae "lists.txt" get tags
   [
       "a",
       "x",
       "c",
       "z",
       null,
       null,
       "q"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_7``.


.. _example_set_get_test_37_8:

+= appends one element
~~~~~~~~~~~~~~~~~~~~~~

tags+=c adds c to the end

**Set metadata:**

.. code-block:: console

   $ fae "append.txt" set 'tags+=c'

**Get metadata:**

.. code-block:: console

   $ fae "append.txt" get tags
   [
       "a",
       "b",
       "c"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_8``.


.. _example_set_get_test_37_9:

+= appends again on a second run
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

jq semantics: += is not add-to-set, duplicates are kept

**Set metadata:**

.. code-block:: console

   $ fae "append.txt" set 'tags+=c'

**Get metadata:**

.. code-block:: console

   $ fae "append.txt" get tags
   [
       "a",
       "b",
       "c",
       "c"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_9``.


.. _example_set_get_test_37_10:

+= with a list value concatenates
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

tags+=[d, e] adds both elements, not one list element

**Set metadata:**

.. code-block:: console

   $ fae "append.txt" set 'tags+=[d, e]'

**Get metadata:**

.. code-block:: console

   $ fae "append.txt" get tags
   [
       "a",
       "b",
       "c",
       "c",
       "d",
       "e"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_10``.


.. _example_set_get_test_37_11:

+= on a missing key creates the list
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

runs.ids+=7 makes runs.ids [7]

**Set metadata:**

.. code-block:: console

   $ fae "append.txt" set 'runs.ids+=7'

**Get metadata:**

.. code-block:: console

   $ fae "append.txt" get runs
   {
       "ids": [
           7
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_11``.


.. _example_set_get_test_37_12:

+= on a nested list element
~~~~~~~~~~~~~~~~~~~~~~~~~~~

people[0].roles+=admin appends inside an object in a list

**Set metadata:**

.. code-block:: console

   $ fae "append.txt" set 'people=[{"name": "A", "roles": ["dev"]}]' && fae "append.txt" set 'people[0].roles+=admin'

**Get metadata:**

.. code-block:: console

   $ fae "append.txt" get 'people[0].roles'
   [
       "dev",
       "admin"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_12``.


.. _example_set_get_test_37_13:

+= on a value that is not a list is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

n=1; n+=2 is an error: += is the list operator, not arithmetic

**Set metadata:**

.. code-block:: console

   $ fae "append.txt" set 'n+=2'; echo "exit=$?"
   ERROR append.txt: Cannot append to n: it holds a value, not a list
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_13``.


.. _example_set_get_test_37_14:

A refused += leaves the value alone
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

n is still 1

**Get metadata:**

.. code-block:: console

   $ fae "append.txt" get n
   1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_14``.


.. _example_set_get_test_37_15:

The refusal names the key and the file
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The message says what was not a list, and where

**Set metadata:**

.. code-block:: console

   $ fae "append.txt" set 'n+=2' 2>&1
   ERROR append.txt: Cannot append to n: it holds a value, not a list

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_15``.


.. _example_set_get_test_37_16:

An object in a document recurses
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

'{"sim": {"temp": 310}}' says the same as sim.temp=310

**Set metadata:**

.. code-block:: console

   $ fae "documents.txt" set '{"sim": {"temp": 310}}'

**Get metadata:**

.. code-block:: console

   $ fae "documents.txt" get sim
   {
       "temp": 310,
       "steps": [
           1,
           2,
           3
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_16``.


.. _example_set_get_test_37_17:

A list in a document is assigned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

'{"sim": {"steps": [9]}}' makes sim.steps [9] and keeps sim.temp

**Set metadata:**

.. code-block:: console

   $ fae "documents.txt" set '{"sim": {"steps": [9]}}'

**Get metadata:**

.. code-block:: console

   $ fae "documents.txt" get sim
   {
       "temp": 310,
       "steps": [
           9
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_17``.


.. _example_set_get_test_37_18:

Naming the object on a path assigns the object
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

sim='{"temp": 1}' names sim, so sim IS that object; sim.steps is gone

**Set metadata:**

.. code-block:: console

   $ fae "documents.txt" set 'sim={"temp": 1}'

**Get metadata:**

.. code-block:: console

   $ fae "documents.txt" get sim
   {
       "temp": 1
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_18``.


.. _example_set_get_test_37_19:

Keys a document does not name survive
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

owner was never named

**Get metadata:**

.. code-block:: console

   $ fae "documents.txt" get owner
   "me"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_19``.


.. _example_set_get_test_37_20:

A document file with a shorter list
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The list in the file is the list, however long the stored one was

**Set metadata:**

.. code-block:: console

   $ fae "documents.txt" set "shrink.json"

**Get metadata:**

.. code-block:: console

   $ fae "documents.txt" get sim.steps
   [
       9
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_20``.


.. _example_set_get_test_37_21:

The same document file applied twice
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Idempotent: the second application changes nothing

**Set metadata:**

.. code-block:: console

   $ fae "documents.txt" set "shrink.json"

**Get metadata:**

.. code-block:: console

   $ fae "documents.txt" get sim.steps
   [
       9
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_21``.


.. _example_set_get_test_37_22:

A document on stdin follows the same rule
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Piped JSON is a document too

**Command:**

.. code-block:: console

   $ echo '{"sim": {"steps": [4, 5]}}' | fae "documents.txt" set

**Get metadata:**

.. code-block:: console

   $ fae "documents.txt" get sim.steps
   [
       4,
       5
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_22``.


.. _example_set_get_test_37_23:

null in a document stores null
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A null is a value, not a deletion; rm deletes

**Set metadata:**

.. code-block:: console

   $ fae "documents.txt" set '{"owner": null}'

**Get metadata:**

.. code-block:: console

   $ fae "documents.txt" get owner
   null

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_23``.


.. _example_set_get_test_37_24:

A top-level JSON list is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

set '[1, 2]' is not a document; it used to REPLACE the document with a list

**Set metadata:**

.. code-block:: console

   $ fae "notobject.txt" set '[1, 2]'; echo "exit=$?"
   ERROR Metadata must be a JSON object, not a list: '[1, 2]'
     To set one key use KEY=VALUE; to add to a list use KEY+=VALUE.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_24``.


.. _example_set_get_test_37_25:

A bare number is refused
~~~~~~~~~~~~~~~~~~~~~~~~

set 8 is not a document

**Set metadata:**

.. code-block:: console

   $ fae "notobject.txt" set '8'; echo "exit=$?"
   ERROR Metadata must be a JSON object, not a value: '8'
     To set one key use KEY=VALUE; to add to a list use KEY+=VALUE.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_25``.


.. _example_set_get_test_37_26:

A refused document leaves the file untouched
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

k is still 1 and the document is still an object

**Command:**

.. code-block:: console

   $ fae "notobject.txt" get
   {
       "k": 1
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_26``.


.. _example_set_get_test_37_27:

The refusal says what a document must be
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The message names the requirement and the alternatives

**Set metadata:**

.. code-block:: console

   $ fae "notobject.txt" set '[1, 2]' 2>&1
   ERROR Metadata must be a JSON object, not a list: '[1, 2]'
     To set one key use KEY=VALUE; to add to a list use KEY+=VALUE.

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_27``.


.. _example_set_get_test_37_28:

[] cannot be assigned
~~~~~~~~~~~~~~~~~~~~~

tags[]=x is query syntax; use += to add or [n] to set one element

**Set metadata:**

.. code-block:: console

   $ fae "notobject.txt" set 'tags[]=x'; echo "exit=$?"
   ERROR '[]' is query-only syntax and cannot be assigned: '.tags[]'. To add to a list use KEY+=VALUE; to set one element use KEY[n]=VALUE.
   exit=1

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_28``.


.. _example_set_get_test_37_29:

The [] refusal points at += and [n]
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

A sentence, not a traceback (it used to be 'unhashable type: list')

**Set metadata:**

.. code-block:: console

   $ fae "notobject.txt" set 'tags[]=x' 2>&1
   ERROR '[]' is query-only syntax and cannot be assigned: '.tags[]'. To add to a list use KEY+=VALUE; to set one element use KEY[n]=VALUE.

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_29``.


.. _example_set_get_test_37_30a:

Running \`set a.b=[9]\` twice equals once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: {"a":{"b":[9]},"t":["x"]}

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_30a``.


.. _example_set_get_test_37_30b:

Running \`set a.b[0]=0\` twice equals once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: {"a":{"b":[0]},"t":["x"]}

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_30b``.


.. _example_set_get_test_37_30c:

Running \`set a.c=1\` twice equals once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: {"a":{"b":[0],"c":1},"t":["x"]}

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_30c``.


.. _example_set_get_test_37_30d:

Running \`set t=["y", "z"]\` twice equals once
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_string\_equal: {"a":{"b":[0],"c":1},"t":["y","z"]}

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_30d``.


.. _example_set_get_test_37_31:

Writing past the end pads the list with null
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

l has one element; l[4]=z puts z at index 4 and null at 1, 2 and 3

**Set metadata:**

.. code-block:: console

   $ fae padded.txt set 'l=["a"]'

**Set metadata:**

.. code-block:: console

   $ fae padded.txt set 'l[4]=z'

**Get metadata:**

.. code-block:: console

   $ fae padded.txt get l
   [
       "a",
       null,
       null,
       null,
       "z"
   ]

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_37_31``.

