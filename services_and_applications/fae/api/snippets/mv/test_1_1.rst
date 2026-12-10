Move a file with metadata from repo A to repo B

.. code-block:: console

   $ touch repo_a/file1.txt

.. code-block:: console

   $ fae file1.txt set 'name="test_file"'

.. code-block:: console

   $ fae file1.txt set 'value=42'
