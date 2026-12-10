Name binding for range query (between values)

.. code-block:: console

   $ fae *.txt *.json find 'people[x].age>=25 and people[x].age<=35'
   file1.txt
