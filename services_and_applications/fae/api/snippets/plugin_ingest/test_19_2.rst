A string, a nested number and a list, then the whole document

.. code-block:: console

   $ fae water.nw set 'author="Jane Doe"'

.. code-block:: console

   $ fae water.nw set 'conditions.temperature=300'

.. code-block:: console

   $ fae water.nw set 'tags=["water", "benchmark"]'

.. code-block:: console

   $ fae water.nw get
   {
       "author": "Jane Doe",
       "conditions": {
           "temperature": 300
       },
       "tags": [
           "water",
           "benchmark"
       ]
   }
