Name binding with three conditions on same element

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>20 and people[x].age<40 and people[x].department=="Engineering"'
   file1.txt
