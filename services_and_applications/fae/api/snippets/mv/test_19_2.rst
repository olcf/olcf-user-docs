Set through ../target.txt from a child directory, read from the parent

.. code-block:: console

   $ fae "../target.txt" set 'parent_ref=true'

.. code-block:: console

   $ fae target.txt get parent_ref
   true
