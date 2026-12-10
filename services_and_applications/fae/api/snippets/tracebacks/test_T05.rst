Edit must reject an outside path without leaking EditException.

.. code-block:: console

   $ cd 'actions' && FAE_REPO_EDITOR=/bin/true fae 'outside/outside.txt' edit; echo "exit=$?"
   ERROR File is not in a fae repo outside/outside.txt
   exit=1
