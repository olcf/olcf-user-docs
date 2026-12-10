Use process substitution for input

.. code-block:: console

   $ fae pipe_proc_sub.txt set < <(echo '{"process_sub": "input"}')

.. code-block:: console

   $ fae pipe_proc_sub.txt get process_sub
   "input"
