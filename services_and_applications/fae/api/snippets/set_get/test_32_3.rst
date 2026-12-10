Set and retrieve a string on a '/'-containing key

.. code-block:: console

   $ fae "slash_keys.txt" set .variables.temperature/units="kelvin"

.. code-block:: console

   $ fae "slash_keys.txt" get .variables.temperature/units
   "kelvin"
