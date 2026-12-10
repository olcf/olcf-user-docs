Append element to array within object

.. code-block:: console

   $ fae "arrays_in_objects.txt" set 'user.tags[2]="verified"'

.. code-block:: console

   $ fae "arrays_in_objects.txt" get "user.tags"
   [
       "admin",
       "inactive",
       "verified"
   ]
