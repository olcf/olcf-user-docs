A missing plugin path must be refused without a traceback.

.. code-block:: console

   $ cd 'repo' && fae plugin install 'plugin_src/no-such-directory'; echo "exit=$?"
   ERROR Unsupported plugin package 'plugin_src/no-such-directory' you must provide a valid path to:
    - plugin folder
    - plugin .zip file
    - plugin .tar.gz file
    - or a url that when downloaded resolves to one of the above.
   exit=1
