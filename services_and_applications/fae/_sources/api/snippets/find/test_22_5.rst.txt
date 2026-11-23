A condition no file satisfies returns empty result

.. code-block:: console

   $ fae *.txt *.json find 'variables.trainset/energy_per_atom.energy>1000'
   (Expected: empty)
   Correctly returned empty
