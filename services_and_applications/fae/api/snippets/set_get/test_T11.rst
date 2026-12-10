Malformed colon syntax must be translated to a concise parse error.

.. code-block:: console

   $ cd 'case-set-parser' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt set 'foo:'; echo "exit=$?"
   ERROR ERROR - looks like a missing value: {"foo": }
   exit=1
