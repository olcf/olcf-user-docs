Modify specific element of array within object

.. code-block:: console

   $ fae "arrays_in_objects.txt" set 'user.tags[1]="inactive"'

.. code-block:: console

   $ fae "arrays_in_objects.txt" get "user.tags[1]"
   "inactive"
