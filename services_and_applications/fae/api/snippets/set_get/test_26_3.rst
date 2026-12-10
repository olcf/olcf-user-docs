Get, transform, and set back to same file

.. code-block:: console

   $ fae pipe_round_trip.txt set '{"value": 10}'

.. code-block:: console

   $ fae pipe_round_trip.txt get | jq '.value = .value * 2' | fae pipe_round_trip.txt set

.. code-block:: console

   $ fae pipe_round_trip.txt get value
   20
