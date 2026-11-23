.. _examples_completion_group_6:

Typing past a closing quote
===========================

A query can be quoted only in part: fae ./\* -r find '.name == 'R<Tab>.
The quote is already closed and R is typed straight after it, in the same
shell word, which bash reads as '.name == R'. bash replaces the WHOLE word
with fae's candidate -- the quoted part too -- so a candidate has to
reproduce the word, and Tab must leave the word reading '.name == Rex'.

WHAT GOES WRONG: fae treats the word as plain unquoted text and offers only
the token being typed, Rex. bash replaces the whole word with it, and the
line becomes fae ./\* -r find Rex: the query is gone, even though the quote
was closed.

The end-to-end checks type the line into a real interactive bash
(bash\_tab.py), press Tab, and read the line bash is left with.


.. _example_completion_test_6_1:

Every candidate reproduces the quoted query
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

bash replaces the whole word, so each candidate must read '.name == Rex'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_1``.


.. _example_completion_test_6_1a:

Completion answers after text typed past a quote
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_completion\_did\_not\_crash

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_1a``.


.. _example_completion_test_6_2:

Tab after a closed single quote completes the value in the query
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The line must not become 'fae ./\* -r find Rex'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_2``.


.. _example_completion_test_6_3:

Tab after a closed double quote completes the value in the query
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The same with double quotes

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_3``.


.. _example_completion_test_6_4:

Tab inside an open quote still completes the value
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Without the closing quote the value is completed inside the quote

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_4``.

