Verify '/' keys produce real nesting, not flat slashed keys

.. code-block:: console

   $ fae "slash_keys.txt" rm 2>/dev/null; fae "slash_keys.txt" set .variables.trainset/energy_per_atom.single_value=true

.. code-block:: console

   $ fae "slash_keys.txt" get .
   {
       "variables": {
           "trainset/energy_per_atom": {
               "single_value": true
           }
       }
   }
