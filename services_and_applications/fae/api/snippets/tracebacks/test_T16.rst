Init must report corrupt global JSON without leaking JsonSerializerException.

.. code-block:: console

   $ cd 'registry-repo' && FAE_GLOBAL_STATE_ROOT='corrupt-global' FAE_DAEMON_AUTOSTART=0 fae init; echo "exit=$?"
   ERROR Your repository registry could not be read.
     corrupt-global/.fae-global/repositories.json
     Expecting property name enclosed in double quotes at line 1, column 2
     This file lists the repositories you have created; it is
     machine-local and lives outside any repository, so the
     directory you are initialising is not at fault. Repairing
     it to `[]` is safe: no repository is touched, and running
     `fae init` again in each one registers it again.
   exit=1
