A bare integer after a dot must still error (use [N]); slash support must not weaken this

.. code-block:: console

   $ fae "slash_keys.txt" set .numbers.20="x"
   (Command failed as expected)
   Command failed as expected
