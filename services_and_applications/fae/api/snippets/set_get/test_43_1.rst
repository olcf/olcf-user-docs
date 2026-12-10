The directory is group-owned and setgid, 2770. fae init adopts that: the repository is shared with the group, directories 2770 and files 0660

.. code-block:: console

   $ stat -c '%a %G' .
   2770 <group>

.. code-block:: console

   $ fae init

.. code-block:: console

   $ fae share status
   Share policy
       declared     shared with <group>
       modes        directories 2770, files 0660
       effective    the group '<group>' (in sync)
       tree         conforms
       exposed      none
