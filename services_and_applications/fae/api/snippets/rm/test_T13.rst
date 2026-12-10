Traversing through a scalar must produce an actionable path error.

.. code-block:: console

   $ cd 'rm_attr_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./scalar.txt rm outer.child; echo "exit=$?"
   ERROR Cannot use outer.child: outer is a value, not an object or a list
   exit=1
