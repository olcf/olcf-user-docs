stderr carries an INFO line naming the created document

.. code-block:: console

   $ cd 'repo' && touch other_info.txt && fae ./other_info.txt edit 2>&1
   INFO other_info.txt: no metadata yet; created an empty document
