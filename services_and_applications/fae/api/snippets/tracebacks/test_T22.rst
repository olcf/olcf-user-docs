Missing required manifest fields must be returned as a concise configuration error.

.. code-block:: console

   $ cd 'state' && fae plugin install 'bad-manifest-plugin'; echo "exit=$?"
   ERROR bad-manifest-plugin has a plugin.json that does not match fae's manifest definition.
     Missing required field(s): provides, version
     A manifest needs name, version, and provides fields; every file_rules extension must start with a dot; a field fae does not define is refused, so check its spelling. The full definition is fae/plugin/plugin.schema.json.
   exit=1
