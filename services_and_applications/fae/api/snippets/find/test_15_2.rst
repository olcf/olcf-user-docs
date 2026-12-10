Multiple files can match when any element satisfies condition

.. code-block:: console

   $ fae *.txt *.json find 'people[].age>20'
   file1.txt
   file2.txt
