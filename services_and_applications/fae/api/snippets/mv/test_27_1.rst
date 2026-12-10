results.csv has metadata; new\_data.csv, with new contents, is moved over it; get shows the old metadata

.. code-block:: console

   $ echo "run 1 results" > results.csv

.. code-block:: console

   $ fae results.csv set 'run="run1"'

.. code-block:: console

   $ fae results.csv set 'status="validated"'

.. code-block:: console

   $ echo "run 2 results" > new_data.csv

.. code-block:: console

   $ mv new_data.csv results.csv

.. code-block:: console

   $ fae results.csv get
   {
       "run": "run1",
       "status": "validated"
   }
