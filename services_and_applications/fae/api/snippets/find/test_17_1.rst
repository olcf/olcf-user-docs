Name binding [x] ensures SAME element satisfies all conditions

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>30 and people[x].department=="Engineering"'
   file1.txt
