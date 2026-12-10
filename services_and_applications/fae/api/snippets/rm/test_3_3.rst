Remove element from array that is nested inside an object

.. code-block:: console

   $ fae arrays.txt set '.team.members=["Alice", "Bob", "Charlie"]'

.. code-block:: console

   $ fae arrays.txt set '.team.name="Alpha"'

.. code-block:: console

   $ fae arrays.txt rm '.team.members[1]'

.. code-block:: console

   $ fae arrays.txt get
   {
       "team": {
           "members": [
               "Alice",
               "Charlie"
           ],
           "name": "Alpha"
       }
   }
