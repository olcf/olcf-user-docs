Move a file with metadata from repo A to repo B

.. code-block:: console

   $ touch file1.txt

.. code-block:: console

   $ fae file1.txt set 'name="test_file"'

.. code-block:: console

   $ fae file1.txt set 'value=42'

.. code-block:: console

   $ mv file1.txt file1.txt
   Metadata successfully moved with file
