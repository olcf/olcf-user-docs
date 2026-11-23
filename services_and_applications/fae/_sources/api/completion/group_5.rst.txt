.. _examples_completion_group_5:

Tab against a closing quote
===========================

Typing a quoted query and pressing Tab with the cursor right after its
closing quote -- fae ./dog.txt find '.name == '<Tab> -- must keep the query.
bash treats the whole quoted word as the word being completed and REPLACES
it with fae's candidate, so every candidate has to begin with the query
typed so far.

WHAT GOES WRONG: fae offers the next token as if a new, empty word had
begun after the quote. bash replaces the quoted query with it: the line
becomes fae ./dog.txt find rex (one stored value), or, for a multi-word
value, which fae offers quoted, that value with its quotes escaped. Either
way the query is gone.

The protocol check asks fae for its candidates; the end-to-end checks type
the line into a real interactive bash through a pseudo-terminal
(bash\_tab.py), press Tab, and read the line bash is left with.


.. _example_completion_test_5_1:

Every candidate keeps the quoted query
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

bash replaces the quoted word with the candidate, so each must start with .name ==

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_1``.


.. _example_completion_test_5_1a:

Completion answers against a closing quote
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_completion\_did\_not\_crash

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_1a``.


.. _example_completion_test_5_2:

Tab with a value to offer keeps the query on the line
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

dog.txt has name=rex; the line must not become 'fae ./dog.txt find rex'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_2``.


.. _example_completion_test_5_3:

Tab inside an open quote still completes the value
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Without the closing quote the value is appended inside the quote

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_3``.


.. _example_completion_test_5_4:

Tab with a multi-word value to offer keeps the query on the line
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

name is rex and "two words", which fae offers quoted; the line must keep the query and gain no escaped quotes

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_5_4``.

