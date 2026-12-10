Setting metadata on a FIFO must report unsupported input without a traceback.

.. code-block:: console

   $ cd 'case-fifo' && FAE_DAEMON_AUTOSTART=0 fae ./unusual-target set 'kind=fifo'; echo "exit=$?"
   ERROR Unable to hash path because unsupported posix path type specified 'fifo'.
     fae records metadata about files and directories. A fifo,
     socket or device node has no contents to fingerprint, so
     there is nothing for a metadata record to refer to.
   exit=1
