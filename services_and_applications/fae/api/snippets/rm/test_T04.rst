An outside path must be rejected without leaking RemoveException.

.. code-block:: console

   $ cd 'rm_attr_test_dir' && FAE_DAEMON_AUTOSTART=0 fae '<rm-outside>/outside.txt' rm; echo "exit=$?"
   ERROR File is not in a fae repo <rm-outside>/outside.txt
   exit=1
