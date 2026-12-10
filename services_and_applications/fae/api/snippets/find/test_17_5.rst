Name binding works with OR operator

.. code-block:: console

   $ fae *.txt *.json find 'people[x].name=="Alice" or people[x].age>40'
   file1.txt
   file2.txt
