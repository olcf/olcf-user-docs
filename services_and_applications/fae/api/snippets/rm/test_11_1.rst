rm a removes a and leaves b

.. code-block:: console

   $ fae data.txt set 'a=1'

.. code-block:: console

   $ fae data.txt set 'b=2'

.. code-block:: console

   $ fae data.txt rm a

.. code-block:: console

   $ fae data.txt get
   {
       "b": 2
   }
