b.txt, then a.txt, then c.txt were given metadata, and find lists them in that order, not alphabetically

.. code-block:: console

   $ fae b.txt set 'k=1'

.. code-block:: console

   $ fae a.txt set 'k=1'

.. code-block:: console

   $ fae c.txt set 'k=1'

.. code-block:: console

   $ fae . -r find 'k'
   b.txt
   a.txt
   c.txt
