.. _examples_completion_group_2:

Completion spans subrepositories
================================

A search from a parent spans the repositories beneath it, and completion is
describes that same search: it reads the key cache of every repository the
search spans, not only the .fae containing the working directory, so a
child's key names are offered from the parent.

WHICH CHILDREN COUNT is not a completion decision -- find already made it.
A child the parent may name is in the parent's manifest and is spanned by
default. A child only its owner can read is deliberately absent from that
manifest, because naming it would publish its existence to the parent's
audience; it is reachable through the owner's own registry, and --private
is what opts into it. Completion mirrors exactly that.

Each child's metadata below is written from inside that child, so a key
appearing in the parent's suggestions can only have come from crossing the
boundary.


.. _example_completion_test_2_1:

The open child is recorded in the parent
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_file\_contains .fae/subrepo.json: open\_child

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_1``.


.. _example_completion_test_2_2:

The private child is NOT recorded in the parent
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_file\_not\_contains .fae/subrepo.json: private\_child

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_2``.


.. _example_completion_test_2_3:

The private child is still visible to its owner
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: private\_child

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_3``.


.. _example_completion_test_2_4:

The parent's own keys are offered
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_4``.


.. _example_completion_test_2_4a:

Completion answers in a nested repository
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_completion\_did\_not\_crash

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_4a``.


.. _example_completion_test_2_5:

A recorded child's keys are offered
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: childkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_5``.


.. _example_completion_test_2_6:

A private child's keys are NOT offered by default
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_not\_contains: secretkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_6``.


.. _example_completion_test_2_7:

--private offers the private child's keys
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: secretkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_7``.


.. _example_completion_test_2_7a:

Completion answers after --private
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_completion\_did\_not\_crash

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_7a``.


.. _example_completion_test_2_8:

--private still offers the parent's keys
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: parentkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_8``.


.. _example_completion_test_2_9:

--private still offers the recorded child's keys
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Checked: test\_output\_contains: childkey

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_2_9``.

