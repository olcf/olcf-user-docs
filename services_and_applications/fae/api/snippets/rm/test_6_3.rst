Remove Chinese greeting from mixed content array by index

.. code-block:: console

   $ fae fruits.txt set '.greetings=["Hello", "你好", "Bonjour", "🌍"]'

.. code-block:: console

   $ fae fruits.txt rm '.greetings[1]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "greetings": [
           "Hello",
           "Bonjour",
           "🌍"
       ]
   }
