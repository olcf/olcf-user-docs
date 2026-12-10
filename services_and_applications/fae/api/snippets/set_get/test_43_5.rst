Everyone can read .fae, so set refuses a file that is not readable by everyone, and exits 78

.. code-block:: console

   $ chmod 600 f

.. code-block:: console

   $ fae f set 'run="x"' 2>&1; echo "exit=$?"
   ERROR refusing to write metadata for a file this repository would expose
     The .fae directory is readable by everyone, but this
     file is not. Recording metadata would publish the file's path, a hash
     of its contents, and its metadata to users who cannot read the file
     itself.
     file:        f  mode 0600  group <group>
     .fae:        .fae  mode 2775  group <group>
     Fix one of:
       * give everyone access to the file:
           chmod a+r f
       * stop sharing this repository:
           fae share set --private
   exit=78
