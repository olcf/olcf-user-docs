empty.txt has no metadata, so there is no key to remove: rm says so and exits 1

.. code-block:: console

   $ fae empty.txt rm k 2>&1; echo "exit=$?"
   ERROR No metadata mapping for empty.txt; nothing to load.
   exit=1
