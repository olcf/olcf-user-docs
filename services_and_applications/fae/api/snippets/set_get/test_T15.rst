Corrupt mapping JSON must be reported without leaking serializer internals.

.. code-block:: console

   $ cd 'case-corrupt-map' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt get; echo "exit=$?"
   ERROR Failed to deserialize mapping metadata, malformed json likely, in .fae/mapping/0000.json: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
       malformed JSON at line 1, column 2: Expecting property name enclosed in double quotes
           1 | {
             | ^
   exit=1
