.. _examples_set_get_group_22:

Removing/Deleting Values
========================

Sets up a document with top-level and nested keys to remove, and checks
that every key is present before anything is removed. Removal itself is
tested in the rm groups.

HOW REMOVAL WORKS:

- 'fae FILE rm KEY' removes that key and leaves the rest of the document
  intact; a nested key (nested.remove) is removed without touching its
  siblings

- 'fae FILE rm' with no key removes the file's whole metadata document
- 'fae <dir> -r rm KEY' removes the key from every tracked file under the
  directory

- A removed key no longer exists (get exits 3), which is different from a
  key stored as null

Removing metadata never removes the file itself.


.. _example_set_get_test_22_1:

Setup has all keys
~~~~~~~~~~~~~~~~~~

Verify all keys are present before deletion tests

**Command:**

.. code-block:: console

   $ fae "delete.txt" get
   {
       "keep": "stays",
       "remove": "goes",
       "nested": {
           "keep": "stays",
           "remove": "goes"
       }
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_22_1``.

