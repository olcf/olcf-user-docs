Search for non-existent name returns empty result

.. code-block:: console

   $ fae *.txt *.json find 'name=="nonexistent"'
   (Expected: empty)
   Correctly returned empty
