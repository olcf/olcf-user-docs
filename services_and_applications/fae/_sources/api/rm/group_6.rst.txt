.. _examples_rm_group_6:

UTF-8 Values
============

Tests removal operations involving Unicode and international characters.

DESIGN DECISIONS:

- Full UTF-8 support for array elements
- CJK characters (Chinese, Japanese, Korean) work correctly
- Emoji characters work correctly
- Can remove UTF-8 values by index
- No normalization - bytes are matched exactly
- Mixed Latin and non-Latin content in same array works

International support is essential. Users worldwide need to store metadata
in their native languages. Emoji are increasingly used for quick visual
categorization (🔴 for urgent, ⭐ for favorites, etc.).


.. _example_rm_test_6_1:

Remove UTF-8 element by index
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove Japanese text from array using index

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.langs=["English", "日本語", "中文"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.langs[1]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "langs": [
           "English",
           "中文"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_1``.


.. _example_rm_test_6_2:

Remove emoji from array
~~~~~~~~~~~~~~~~~~~~~~~

Remove emoji element from array

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.icons=["🍎", "🍌", "🍇"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.icons[0]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "icons": [
           "🍌",
           "🍇"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_2``.


.. _example_rm_test_6_3:

Remove from mixed Unicode array
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Remove Chinese greeting from mixed content array by index

**Set metadata:**

.. code-block:: console

   $ fae fruits.txt set '.greetings=["Hello", "你好", "Bonjour", "🌍"]'

**Remove metadata:**

.. code-block:: console

   $ fae fruits.txt rm '.greetings[1]'

**Command:**

.. code-block:: console

   $ fae fruits.txt get
   {
       "greetings": [
           "Hello",
           "Bonjour",
           "🌍"
       ]
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_6_3``.

