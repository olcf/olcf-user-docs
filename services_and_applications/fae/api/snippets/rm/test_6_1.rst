Remove Japanese text from array using index

.. code-block:: console

   $ fae fruits.txt set '.langs=["English", "日本語", "中文"]'

.. code-block:: console

   $ fae fruits.txt rm '.langs[1]'

.. code-block:: console

   $ fae fruits.txt get
   {
       "langs": [
           "English",
           "中文"
       ]
   }
