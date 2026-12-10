Plugin installation must report corrupt JSON without leaking serializer internals.

.. code-block:: console

   $ cd 'state' && fae plugin install 'broken-plugin'; echo "exit=$?"
   ERROR broken-plugin has a plugin.json that is not valid JSON.
     Corrupt file encountered: broken-plugin/plugin.json
     Nothing was installed. Fix the manifest in the package and run the install again.
       malformed JSON at line 1, column 2: Expecting property name enclosed in double quotes
           1 | {
             | ^
   exit=1
