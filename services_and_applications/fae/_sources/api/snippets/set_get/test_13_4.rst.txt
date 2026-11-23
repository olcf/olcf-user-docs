Set and retrieve mixed Unicode content

.. code-block:: console

   $ fae "unicode.txt" set 'mixed="Hello 世界 🌍"'

.. code-block:: console

   $ fae "unicode.txt" get "mixed"
   "Hello 世界 🌍"
