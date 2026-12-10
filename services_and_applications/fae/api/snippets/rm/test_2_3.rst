Remove a top-level key that contains nested children

.. code-block:: console

   $ fae nested.txt set '.config.debug=true'

.. code-block:: console

   $ fae nested.txt set '.config.verbose=false'

.. code-block:: console

   $ fae nested.txt set '.name="test"'

.. code-block:: console

   $ fae nested.txt rm '.config'

.. code-block:: console

   $ fae nested.txt get
   {
       "name": "test"
   }
