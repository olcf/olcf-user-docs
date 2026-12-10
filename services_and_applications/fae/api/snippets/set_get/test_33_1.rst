With people=[{"name": "bob"}], 'get .people.name' prints nothing and exits 3 because 'people' is an array and no bracket index was given

.. code-block:: console

   $ fae "bracket_notation.txt" set 'people=[{"name": "bob"}]'

.. code-block:: console

   $ fae "bracket_notation.txt" get .people.name; echo "exit=$?"
   exit=3
