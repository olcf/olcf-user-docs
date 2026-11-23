.. _examples_set_get_group_13:

Unicode and International
=========================

Tests storage and retrieval of Unicode content including CJK characters,
emoji, and accented Latin characters.

DESIGN DECISIONS:

- Full UTF-8 support for all string values
- Japanese, Chinese, Korean characters work correctly
- Emoji are fully supported (including multi-codepoint sequences)
- Accented Latin characters (café, résumé) preserved
- Mixed Unicode content works
- No normalization applied - bytes stored as-is

Unicode support is essential for international users. The metadata system
is encoding-agnostic: it stores and retrieves bytes exactly as provided.
This means NFC vs NFD normalization is the user's responsibility if needed.


.. _example_set_get_test_13_1:

Japanese characters
~~~~~~~~~~~~~~~~~~~

Set and retrieve Japanese Unicode string

**Set metadata:**

.. code-block:: console

   $ fae "unicode.txt" set 'greeting="こんにちは"'

**Get metadata:**

.. code-block:: console

   $ fae "unicode.txt" get "greeting"
   "こんにちは"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_1``.


.. _example_set_get_test_13_2:

Emoji characters
~~~~~~~~~~~~~~~~

Set and retrieve emoji characters

**Set metadata:**

.. code-block:: console

   $ fae "unicode.txt" set 'emoji="🎉🎊🎁"'

**Get metadata:**

.. code-block:: console

   $ fae "unicode.txt" get "emoji"
   "🎉🎊🎁"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_2``.


.. _example_set_get_test_13_3:

Chinese characters
~~~~~~~~~~~~~~~~~~

Set and retrieve Chinese Unicode string

**Set metadata:**

.. code-block:: console

   $ fae "unicode.txt" set 'chinese="你好世界"'

**Get metadata:**

.. code-block:: console

   $ fae "unicode.txt" get "chinese"
   "你好世界"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_3``.


.. _example_set_get_test_13_4:

Mixed Unicode
~~~~~~~~~~~~~

Set and retrieve mixed Unicode content

**Set metadata:**

.. code-block:: console

   $ fae "unicode.txt" set 'mixed="Hello 世界 🌍"'

**Get metadata:**

.. code-block:: console

   $ fae "unicode.txt" get "mixed"
   "Hello 世界 🌍"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_4``.


.. _example_set_get_test_13_5:

Accented characters
~~~~~~~~~~~~~~~~~~~

Set and retrieve accented Latin characters

**Set metadata:**

.. code-block:: console

   $ fae "unicode.txt" set 'french="café résumé naïve"'

**Get metadata:**

.. code-block:: console

   $ fae "unicode.txt" get "french"
   "café résumé naïve"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_13_5``.

