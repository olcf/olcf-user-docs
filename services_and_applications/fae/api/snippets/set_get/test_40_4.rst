A file named star\*.txt is set, as a name rather than a pattern

.. code-block:: console

   $ printf 'stdin/star*.txt\n' | fae - set lit=1

.. code-block:: console

   $ fae 'stdin/star*.txt' get lit
   1
