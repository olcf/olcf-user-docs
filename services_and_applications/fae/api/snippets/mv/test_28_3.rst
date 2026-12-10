--rehash needs the full scan --no-scan skips: a usage error, exit 2

.. code-block:: console

   $ fae status --rehash --no-scan 2>&1; echo "exit=$?"
   ERROR --rehash cannot be combined with --no-scan: it hashes every tracked file and updates their records, which needs a full scan and changes the repository.
   exit=2
