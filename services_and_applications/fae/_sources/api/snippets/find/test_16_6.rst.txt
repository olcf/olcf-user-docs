Query on nested array with no matches

.. code-block:: console

   $ fae *.txt find 'company.departments[].employees[].level>10'
   (Expected: empty)
   Correctly returned empty
