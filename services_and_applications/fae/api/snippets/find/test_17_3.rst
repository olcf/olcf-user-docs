Name binding works with string comparisons on both sides

.. code-block:: console

   $ fae *.txt *.json find 'people[x].name=="Frank" and people[x].department=="Management"'
   file2.txt
