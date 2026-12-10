Linking a tagged file leaves the metadata where it was; linking and removing the original together moves it to the surviving name

.. code-block:: console

   $ touch h.txt; fae h.txt set 'linked="yes"'; ln h.txt h2.txt
