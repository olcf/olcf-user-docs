A query-parser failure in get must not expose MetadataQueryException.

.. code-block:: console

   $ cd 'case-get-query' && FAE_DAEMON_AUTOSTART=0 fae ./input.txt get '()'; echo "exit=$?"
   ERROR Expression names no key to look up: '.'
     A query is a key path, optionally compared, joined by and / or:
       .name
       .details.color == "red"
       .age >= 18 and .tags[] == "new"
     Comparisons are  ==  !=  >  >=  <  <=
     in query:  ()
     A get query is a key path, optionally compared:
       fae <path> get name
       fae <path> get details.color
       fae <path> get 'details.color == "red"'
   exit=1
