.. _examples_completion_group_4:

Quoted keys
===========

A key name that is not a bare identifier -- one with a dot in it, a
space, a leading dot -- must be written quoted in a query: '.".people"',
'."a.b"'. Completion has to offer exactly that text, quotes included.

WHAT WENT WRONG BEFORE: the completion cache stored key paths by gluing
names together with dots, so {".people": 1} became the line '..people'
(which no fae command accepts) and {"a.b": 2} became '.a.b' -- the
spelling of the NESTED key {"a": {"b": 2}}. Completion offered both.

Candidates here are what fae prints on its plain protocol (the one an
older-registered bash function receives), so outside a quote the
quotes arrive backslash-escaped ('.\\"a.b\\"') and inside a single quote
they arrive raw.


.. _example_completion_test_4_1:

The leading-dot key is offered quoted
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: \\.\\\\"\\.people\\\\"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_1``.


.. _example_completion_test_4_1a:

Completion answers for a bare dot
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_completion\_did\_not\_crash

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_1a``.


.. _example_completion_test_4_2:

The dotted key is offered quoted
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: \\.\\\\"a\\.b\\\\"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_2``.


.. _example_completion_test_4_3:

A plain key is still offered bare
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_3``.


.. _example_completion_test_4_4:

The unusable '..people' spelling is never offered
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No candidate is the raw, grammar-rejected concatenation

**Get metadata:**

.. code-block:: console

   $ cd 'completion_test_dir' && _FAE_COMPLETE=complete_bash COMP_LINE='fae ./ get .' COMP_POINT=13 fae
   .\".people\" 
   .\"a.b\" 
   .parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_4``.


.. _example_completion_test_4_5:

The dotted key is never offered as the nested key
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

No candidate is '.a.b', which would mean {"a": {"b": ...}}

**Get metadata:**

.. code-block:: console

   $ cd 'completion_test_dir' && _FAE_COMPLETE=complete_bash COMP_LINE='fae ./ get .' COMP_POINT=13 fae
   .\".people\" 
   .\"a.b\" 
   .parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_5``.


.. _example_completion_test_4_6:

Inside a quote the key arrives with raw quotes
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: ."a.b"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_6``.


.. _example_completion_test_4_6a:

Completion answers inside a single quote
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_completion\_did\_not\_crash

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_6a``.


.. _example_completion_test_4_7:

A bare partial of a quoted key's name offers it quoted
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: \\.\\\\"a\\.b\\\\"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_7``.


.. _example_completion_test_4_7a:

Completion answers for a bare partial
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_completion\_did\_not\_crash

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_7a``.


.. _example_completion_test_4_8:

The completed text is a query get accepts
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Passing the exact quoted form back to get returns the value

**Get metadata:**

.. code-block:: console

   $ cd 'completion_test_dir' && fae ./parent_file.txt get '."a.b"'
   2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_4_8``.

