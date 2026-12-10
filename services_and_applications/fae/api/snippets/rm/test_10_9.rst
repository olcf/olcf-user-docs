No recursive rm prints a traceback.

.. code-block:: console

   $ cd 'rm_attr_test_dir' && fae nosuch -r rm -y </dev/null; echo "exit=$?"
   INFO Nothing is tracked at or below nosuch; nothing removed.
   exit=0
