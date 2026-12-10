A special file in a plugin package must not leak shutil.SpecialFileError.

.. code-block:: console

   $ cd 'plugins' && fae plugin install 'special-file-plugin'; echo "exit=$?"
   ERROR special-file-plugin/not-copyable.sock is not a regular file or directory. A plugin directory may hold only regular files and directories, so this plugin cannot be trusted or run. Replace the entry with a regular file, or remove it.
   exit=1
