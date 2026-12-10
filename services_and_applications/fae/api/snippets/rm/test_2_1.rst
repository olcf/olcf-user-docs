Remove a specific key from a deeply nested object

.. code-block:: console

   $ fae nested.txt set '.a.b.c.d="value"'

.. code-block:: console

   $ fae nested.txt set '.a.b.c.e="other"'

.. code-block:: console

   $ fae nested.txt rm '.a.b.c.d'

.. code-block:: console

   $ fae nested.txt get
   {
       "a": {
           "b": {
               "c": {
                   "e": "other"
               }
           }
       }
   }
