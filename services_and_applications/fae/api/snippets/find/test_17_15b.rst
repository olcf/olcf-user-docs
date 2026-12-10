Binding works with variable name 'item'

.. code-block:: console

   $ fae *.txt *.json find 'people[item].age>30 and people[item].department=="Engineering"'
   file1.txt
