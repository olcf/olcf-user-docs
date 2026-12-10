.. code-block:: console

   $ cd 'find_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./file2.txt find 'name == "banana"' 2>/dev/null; echo "exit=$?"
   exit=65
