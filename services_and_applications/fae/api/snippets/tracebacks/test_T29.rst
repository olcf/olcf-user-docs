Non-permission OSError subclasses must not escape setup.

.. code-block:: console

   $ FAE_GLOBAL_STATE_ROOT='<global-root>-parent-file' fae setup; echo "exit=$?"
   ERROR fae's state directory cannot be created:
     <global-root>-parent-file/.fae-global
     Not a directory
     This location comes from FAE_GLOBAL_STATE_ROOT, or
     from your home directory when that is unset. It has
     to be a directory fae can create inside.
     Setting this up is what `fae setup` does, so there is
     nothing else to try until the location is usable.
   exit=1
