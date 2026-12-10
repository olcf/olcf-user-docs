Set a boolean on a '/'-containing key without quoting the segment

.. code-block:: console

   $ fae "slash_keys.txt" set .variables.trainset/energy_per_atom.single_value=true

.. code-block:: console

   $ fae "slash_keys.txt" get .variables.trainset/energy_per_atom.single_value
   true
