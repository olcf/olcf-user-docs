.. _examples_find_group_24:

UTF-8 Support
=============

Tests full Unicode/UTF-8 support in metadata values. Modern applications
require internationalization support for global users.

DESIGN DECISIONS:

- All string values are stored and compared as UTF-8
- Chinese, Japanese, Korean, and other scripts are fully supported
- Emoji are valid string content (they're just Unicode code points)
- String comparison is byte-level UTF-8 comparison (not locale-aware)
- No normalization is applied (NFC vs NFD differences are preserved)
- JSON encoding handles all Unicode correctly

This enables metadata in any language, including mixed-language content,
and modern communication patterns that include emoji.


.. _example_find_test_24_1:

Chinese string equality
~~~~~~~~~~~~~~~~~~~~~~~

Find file by Chinese string value

**Find files:**

.. code-block:: console

   $ fae utf8_test_dir/*.txt find 'title=="中文标题"'
   utf8_test_dir/chinese.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_1``.


.. _example_find_test_24_3:

Japanese string equality
~~~~~~~~~~~~~~~~~~~~~~~~

Find file by Japanese string value

**Find files:**

.. code-block:: console

   $ fae utf8_test_dir/*.txt find 'title=="日本語タイトル"'
   utf8_test_dir/japanese.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_3``.


.. _example_find_test_24_5:

Emoji in value
~~~~~~~~~~~~~~

Find file with emoji in string value

**Find files:**

.. code-block:: console

   $ fae utf8_test_dir/*.txt find 'mood=="😀"'
   utf8_test_dir/emoji.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_5``.


.. _example_find_test_24_13:

UTF-8 with OR operator
~~~~~~~~~~~~~~~~~~~~~~

Combine UTF-8 queries with OR

**Find files:**

.. code-block:: console

   $ fae utf8_test_dir/*.txt find 'author=="张三" or author=="田中太郎"'
   utf8_test_dir/chinese.txt
   utf8_test_dir/japanese.txt

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_13``.


.. _example_find_test_24_15:

UTF-8 no match
~~~~~~~~~~~~~~

UTF-8 query with no matches

**Find files:**

.. code-block:: console

   $ fae utf8_test_dir/*.txt find 'title=="不存在的标题"'

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_24_15``.

