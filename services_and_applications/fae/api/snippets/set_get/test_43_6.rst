chmod 644 makes the file readable by everyone, and the same set is accepted

.. code-block:: console

   $ chmod 644 f

.. code-block:: console

   $ fae f set 'run="x"'; echo "exit=$?"
   exit=0

.. code-block:: console

   $ fae f get run
   "x"
