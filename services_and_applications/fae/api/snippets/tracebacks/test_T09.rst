A nonexistent local plugin path must not leak PluginManagerRuntimeException.

.. code-block:: console

   $ cd 'state' && fae plugin install ./does-not-exist; echo "exit=$?"
   ERROR Unsupported plugin package './does-not-exist' you must provide a valid path to:
    - plugin folder
    - plugin .zip file
    - plugin .tar.gz file
    - or a url that when downloaded resolves to one of the above.
   exit=1
