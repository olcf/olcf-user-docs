A tagged file renamed inside its repository keeps its metadata at the new name only

.. code-block:: console

   $ touch orig.txt; fae orig.txt set 'kind="renamed"'; mv orig.txt renamed.txt
