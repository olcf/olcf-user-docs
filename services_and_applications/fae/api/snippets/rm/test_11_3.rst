With its only key gone the document is empty, and rm says the file is no longer tracked

.. code-block:: console

   $ fae last.txt set 'only=1'

.. code-block:: console

   $ fae last.txt rm only 2>&1
   INFO last.txt: no metadata left, no longer tracked
