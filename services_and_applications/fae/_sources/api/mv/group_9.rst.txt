.. _examples_mv_group_9:

Edge Cases
==========

Tests unusual but valid scenarios: very long metadata, many keys, Unicode
content, hidden files, and files with special characters in names.

DESIGN DECISIONS:

- No artificial limits on metadata size (within filesystem constraints)
- No limits on number of metadata keys per file
- Full Unicode support including emoji and CJK characters
- Hidden files (dotfiles) are treated the same as regular files
- Filenames with spaces and special characters must work correctly
- The daemon must handle all valid POSIX filenames

These edge cases often reveal bugs in string handling, path parsing, or
assumptions about 'normal' file patterns.


.. _example_mv_test_9_1:

Long metadata value preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

9.1 Long metadata value preserved

**Command:**

.. code-block:: console

   $ fae repo_b/long_meta.txt get
   {
       "long_string": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
   }


.. _example_mv_test_9_1b:

Long metadata - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

9.1b Long metadata - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/long_meta.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_9_2a:

Many keys - first key
~~~~~~~~~~~~~~~~~~~~~

9.2a Many keys - first key

**Get metadata:**

.. code-block:: console

   $ fae repo_b/many_keys.txt get key1
   1


.. _example_mv_test_9_2b:

Many keys - last key
~~~~~~~~~~~~~~~~~~~~

9.2b Many keys - last key

**Get metadata:**

.. code-block:: console

   $ fae repo_b/many_keys.txt get key20
   20


.. _example_mv_test_9_2c:

Many keys - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~

9.2c Many keys - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/many_keys.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_9_3:

Unicode metadata preserved
~~~~~~~~~~~~~~~~~~~~~~~~~~

9.3 Unicode metadata preserved

**Command:**

.. code-block:: console

   $ fae repo_b/unicode.txt get
   {
       "emoji": "🎉",
       "japanese": "日本語"
   }


.. _example_mv_test_9_3b:

Unicode metadata - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

9.3b Unicode metadata - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/unicode.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_9_4:

Hidden file metadata
~~~~~~~~~~~~~~~~~~~~

9.4 Hidden file metadata

**Command:**

.. code-block:: console

   $ fae repo_b/.hidden_file get
   {
       "hidden": true
   }


.. _example_mv_test_9_4b:

Hidden file - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

9.4b Hidden file - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/.hidden_file get; echo "exit=$?"
   exit=3


.. _example_mv_test_9_5:

Filename with spaces
~~~~~~~~~~~~~~~~~~~~

9.5 Filename with spaces

**Command:**

.. code-block:: console

   $ fae repo_b/file with spaces.txt get
   {
       "spaced": true
   }


.. _example_mv_test_9_5b:

Filename with spaces - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

9.5b Filename with spaces - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/file with spaces.txt get; echo "exit=$?"
   exit=3


.. _example_mv_test_9_6:

Filename with special chars
~~~~~~~~~~~~~~~~~~~~~~~~~~~

9.6 Filename with special chars

**Command:**

.. code-block:: console

   $ fae repo_b/file-with_special.chars.txt get
   {
       "special_name": true
   }


.. _example_mv_test_9_6b:

Special chars filename - source cleaned
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

9.6b Special chars filename - source cleaned

**Command:**

.. code-block:: console

   $ fae repo_a/file-with_special.chars.txt get; echo "exit=$?"
   exit=3

