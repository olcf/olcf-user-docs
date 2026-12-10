Find command without query argument should fail

.. code-block:: console

   $ fae 'file1.txt' find; echo "exit=$?"
   ERROR No query was specified, find expects a query i.e. foo == 'bar' .
   exit=1
