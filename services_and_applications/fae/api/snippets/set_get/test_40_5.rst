starX.txt would match star\*.txt as a pattern; it must be untouched

.. code-block:: console

   $ fae stdin/starX.txt get lit; echo "exit=$?"
   exit=3
