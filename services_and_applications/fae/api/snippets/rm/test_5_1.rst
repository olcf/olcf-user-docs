Remove element from array that is deeply nested in object hierarchy

.. code-block:: console

   $ fae nested.txt set '.config.settings.themes=["dark", "light", "auto"]'

.. code-block:: console

   $ fae nested.txt set '.config.settings.version=2'

.. code-block:: console

   $ fae nested.txt rm '.config.settings.themes[0]'

.. code-block:: console

   $ fae nested.txt get
   {
       "config": {
           "settings": {
               "themes": [
                   "light",
                   "auto"
               ],
               "version": 2
           }
       }
   }
