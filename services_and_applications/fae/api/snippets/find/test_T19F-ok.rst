.. code-block:: console

   $ cd 'find_test_dir' && FAE_DAEMON_AUTOSTART=0 fae ./file1.txt find 'name == "apple"' 2>/dev/null; echo "exit=$?"
   file1.txt
   exit=0
