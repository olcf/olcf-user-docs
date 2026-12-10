Private-repository share status is a successful inspection command.

.. code-block:: console

   $ cd 'actions' && fae share status; echo "exit=$?"
   Share policy
       declared     private
       effective    you only (in sync)
       tree         unreachable behind an owner-only .fae
       exposed      none
   exit=0
