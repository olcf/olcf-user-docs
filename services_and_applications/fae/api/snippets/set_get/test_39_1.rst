Each file in the damaged shard is reported naming the shard and where the parser stopped

.. code-block:: console

   $ cd 'case-get' && fae . get x
   ERROR a.txt: Failed to deserialize user metadata, malformed json likely, in .fae/metadata/user/00000000.json: Expecting property name enclosed in double quotes at line 8, column 47
   ERROR b.txt: Failed to deserialize user metadata, malformed json likely, in .fae/metadata/user/00000000.json: Expecting property name enclosed in double quotes at line 8, column 47
   ERROR c.txt: Failed to deserialize user metadata, malformed json likely, in .fae/metadata/user/00000000.json: Expecting property name enclosed in double quotes at line 8, column 47
