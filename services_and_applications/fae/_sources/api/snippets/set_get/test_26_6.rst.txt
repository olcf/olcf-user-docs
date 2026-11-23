Restructure data using jq

.. code-block:: console

   $ get person | jq '{fullName: ...}' | set
   Data reformatted correctly
