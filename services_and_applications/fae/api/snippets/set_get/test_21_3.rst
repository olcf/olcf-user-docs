A quoted string stays a string even when it looks numeric

.. code-block:: console

   $ fae f set 'zip="00123"'

.. code-block:: console

   $ fae f get zip
   "00123"
