A path with more than one '/'-containing segment

.. code-block:: console

   $ fae "slash_keys.txt" set .group/a.sub/b.leaf=42

.. code-block:: console

   $ fae "slash_keys.txt" get .group/a.sub/b.leaf
   42
