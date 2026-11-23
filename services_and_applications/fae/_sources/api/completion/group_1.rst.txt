.. _examples_completion_group_1:

Query after a flag
==================

A metadata command's flags sit between the subcommand and the query:

    fae . -r find --private 'name=="x"'

so by the time the user is typing the query, a flag is already on the line.
Completion has to see straight past it and go on offering metadata keys.

WHAT GOES WRONG WITHOUT THIS: the completer filters flags out when it
decides which MODE it is in, then hands the unfiltered word list to the
metadata completer anyway. The flag arrives as a query token, and find's
state machine -- which assumes any token that is not '(' is a key path --
concludes the user has already typed a key and starts offering comparison
operators instead. The user sees '>=', '==', 'and' where the key names
should be.

This is about any word beginning with '-', not about --private. An unknown
flag is included below to pin that down, because a fix that special-cases
one flag name would pass a narrower test and still be wrong.


.. _example_completion_test_1_1:

A bare query offers metadata keys
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_1``.


.. _example_completion_test_1_1a:

Completion answers for a bare query
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_completion\_did\_not\_crash

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_1a``.


.. _example_completion_test_1_2:

A query after --private offers metadata keys
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_2``.


.. _example_completion_test_1_2a:

Completion answers after --private
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_completion\_did\_not\_crash

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_2a``.


.. _example_completion_test_1_3:

A query after --private offers no comparison operator
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: ==

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_3``.


.. _example_completion_test_1_4:

A query after --private offers no logical operator
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: and

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_4``.


.. _example_completion_test_1_5:

A partial key after --private still completes
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_5``.


.. _example_completion_test_1_6:

An unrelated flag does not swallow the query
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_6``.


.. _example_completion_test_1_7:

get offers keys after a flag
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_1_7``.

