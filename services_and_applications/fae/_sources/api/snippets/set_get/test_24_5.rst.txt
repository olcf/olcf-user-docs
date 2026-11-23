Pipe formatted multiline JSON

.. code-block:: console

   $ cat << 'EOF' | fae "pipe_multiline.txt" set
   Multiline JSON parsed correctly
