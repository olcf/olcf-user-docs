A '/'-containing segment combined with [N] bracket notation

.. code-block:: console

   $ fae "slash_keys.txt" set .data/series[0]="first"

.. code-block:: console

   $ fae "slash_keys.txt" get .data/series[0]
   "first"
