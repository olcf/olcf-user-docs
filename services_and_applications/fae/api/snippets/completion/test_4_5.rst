No candidate is '.a.b', which would mean {"a": {"b": ...}}

.. code-block:: console

   $ cd 'completion_test_dir' && _FAE_COMPLETE=complete_bash COMP_LINE='fae ./ get .' COMP_POINT=13 fae
   .\".people\" 
   .\"a.b\" 
   .parentkey
