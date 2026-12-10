fae whole.txt rm removes every key at once; get then finds nothing and exits 3

.. code-block:: console

   $ fae whole.txt set 'a=1'

.. code-block:: console

   $ fae whole.txt set 'b=2'

.. code-block:: console

   $ fae whole.txt rm

.. code-block:: console

   $ fae whole.txt get; echo "exit=$?"
   exit=3
