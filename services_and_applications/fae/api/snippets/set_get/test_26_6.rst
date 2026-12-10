Restructure data using jq

.. code-block:: console

   $ fae pipe_extract.txt set '{"person": {"firstName": "John", "lastName": "Doe", "age": 30}}'

.. code-block:: console

   $ fae pipe_extract.txt get person | jq '{fullName: (.firstName + " " + .lastName), age}' | fae pipe_reformatted.txt set

.. code-block:: console

   $ fae pipe_reformatted.txt get fullName
   "John Doe"
