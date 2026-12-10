Deleting a tagged file and recreating the path -- what an editor's save-by-replace does -- leaves the metadata with the path, and is never followed as a move of the path onto itself

.. code-block:: console

   $ touch r.txt; fae r.txt set 'kept="yes"'; rm r.txt; touch r.txt
