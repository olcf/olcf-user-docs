.. _examples_set_get_group_43:

Sharing a repository with a group
=================================

Tests how a repository created in a group directory is shared, and what set
refuses so that sharing never publishes a file the group cannot read.

DESIGN DECISIONS:

- fae init in a setgid, group-owned directory adopts that directory's policy
  by itself: 2770 means shared with the group only (files 0660), 2775 means
  readable by everyone (files 0664). fae share status reports both

- Metadata names a file's path and a hash of its contents, so set refuses
  (exit 78) to record metadata for a file that the repository's readers
  cannot read themselves. The message says who could read .fae, and how to
  fix it: give them access to the file, or stop sharing

- Once the file is readable by those who can read .fae, set succeeds

The group is a real group of the user running the tests; the records show it
as <group>.


.. _example_set_get_test_43_1:

In a 2770 directory, init shares with the group
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The directory is group-owned and setgid, 2770. fae init adopts that: the repository is shared with the group, directories 2770 and files 0660

**Command:**

.. code-block:: console

   $ stat -c '%a %G' .
   2770 <group>

**Command:**

.. code-block:: console

   $ fae init

**Command:**

.. code-block:: console

   $ fae share status
   Share policy
       declared     shared with <group>
       modes        directories 2770, files 0660
       effective    the group '<group>' (in sync)
       tree         conforms
       exposed      none

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_43_1``.


.. _example_set_get_test_43_2:

A file the group cannot read is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

With the repository shared, set refuses to record metadata for a file only its owner can read, and exits 78

**Command:**

.. code-block:: console

   $ chmod 600 f

**Set metadata:**

.. code-block:: console

   $ fae f set 'run="x"' 2>&1; echo "exit=$?"
   ERROR refusing to write metadata for a file this repository would expose
     The .fae directory is readable by the group '<group>', but this
     file is not. Recording metadata would publish the file's path, a hash
     of its contents, and its metadata to users who cannot read the file
     itself.
     file:        f  mode 0600  group <group>
     .fae:        .fae  mode 2770  group <group>
     Fix one of:
       * give the group '<group>' access to the file:
           chmod g+r f
       * stop sharing this repository:
           fae share set --private
   exit=78

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_43_2``.


.. _example_set_get_test_43_3:

Once the group can read the file, set succeeds
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

chmod 640 gives the group read access, and the same set is accepted

**Command:**

.. code-block:: console

   $ chmod 640 f

**Set metadata:**

.. code-block:: console

   $ fae f set 'run="x"'; echo "exit=$?"
   exit=0

**Get metadata:**

.. code-block:: console

   $ fae f get run
   "x"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_43_3``.


.. _example_set_get_test_43_4:

In a 2775 directory, init shares with everyone
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

The directory is group-owned and setgid, 2775. fae init adopts that: directories 2775 and files 0664, so everyone can read the metadata

**Command:**

.. code-block:: console

   $ stat -c '%a %G' .
   2775 <group>

**Command:**

.. code-block:: console

   $ fae init

**Command:**

.. code-block:: console

   $ fae share status
   Share policy
       declared     shared with <group>
       modes        directories 2775, files 0664
       effective    everyone (in sync)
       tree         conforms
       exposed      none

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_43_4``.


.. _example_set_get_test_43_5:

A file everyone cannot read is refused
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Everyone can read .fae, so set refuses a file that is not readable by everyone, and exits 78

**Command:**

.. code-block:: console

   $ chmod 600 f

**Set metadata:**

.. code-block:: console

   $ fae f set 'run="x"' 2>&1; echo "exit=$?"
   ERROR refusing to write metadata for a file this repository would expose
     The .fae directory is readable by everyone, but this
     file is not. Recording metadata would publish the file's path, a hash
     of its contents, and its metadata to users who cannot read the file
     itself.
     file:        f  mode 0600  group <group>
     .fae:        .fae  mode 2775  group <group>
     Fix one of:
       * give everyone access to the file:
           chmod a+r f
       * stop sharing this repository:
           fae share set --private
   exit=78

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_43_5``.


.. _example_set_get_test_43_6:

Once everyone can read the file, set succeeds
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

chmod 644 makes the file readable by everyone, and the same set is accepted

**Command:**

.. code-block:: console

   $ chmod 644 f

**Set metadata:**

.. code-block:: console

   $ fae f set 'run="x"'; echo "exit=$?"
   exit=0

**Get metadata:**

.. code-block:: console

   $ fae f get run
   "x"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_43_6``.

