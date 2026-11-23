Search single explicit file that doesn't match returns empty

.. code-block:: console

   $ fae "file1.txt" find 'name=="banana"'
   (Expected: empty)
   Correctly returned empty
