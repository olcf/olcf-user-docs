Nothing on standard input: a warning, nothing ingested

.. code-block:: console

   $ printf '' | fae - ingest; echo "exit=$?"
   WARNING no paths on standard input; nothing to do
   exit=0
