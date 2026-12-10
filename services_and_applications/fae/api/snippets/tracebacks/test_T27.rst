A Requests failure after server discovery must be translated to a CLI error.

.. code-block:: console

   $ cd 'plugins' && fae plugin install 'http://127.0.0.1:42505/plugin.zip'; echo "exit=$?"
   ERROR Failed to connect to the URL: ('Connection aborted.', RemoteDisconnected('Remote end closed connection without response'))
     source: http://127.0.0.1:42505/plugin.zip
     Nothing was installed. The server accepted the connection and then dropped it, so this may be worth retrying.
   exit=1
