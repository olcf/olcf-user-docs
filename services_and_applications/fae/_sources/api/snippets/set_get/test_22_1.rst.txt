Verify all keys are present before deletion tests

.. code-block:: console

   $ fae "delete.txt" get
   {
       "keep": "stays",
       "remove": "goes",
       "nested": {
           "keep": "stays",
           "remove": "goes"
       }
   }
   Output contains expected substring
