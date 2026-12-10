Name binding prevents false positives from different elements

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>=35 and people[x].department=="Engineering"'
   file1.txt
