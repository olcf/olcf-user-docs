Search for value not in any array returns empty

.. code-block:: console

   $ fae *.txt *.json find 'tags[]=="sour"'
   (Expected: empty)
   Correctly returned empty
