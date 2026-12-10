Modify value deep within nested structure

.. code-block:: console

   $ fae "complex.txt" set 'company.departments[0].employees[1].level=6'

.. code-block:: console

   $ fae "complex.txt" get "company.departments[0].employees[1].level"
   6
