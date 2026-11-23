Remove Chinese greeting from mixed content array by index

.. code-block:: console

   $ (cd "rm_attr_test_dir" && fae "fruits.txt" get)
   Expected:
   {"greetings":["Hello","Bonjour","🌍"]}
   Actual:
   {"greetings":["Hello","Bonjour","🌍"]}
