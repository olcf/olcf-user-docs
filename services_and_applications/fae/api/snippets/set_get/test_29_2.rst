Use process substitution to compare outputs

.. code-block:: console

   $ fae proc_sub1.txt set '{"key": "value1"}'

.. code-block:: console

   $ fae proc_sub2.txt set '{"key": "value2"}'

.. code-block:: console

   $ diff <(fae proc_sub1.txt get key) <(fae proc_sub2.txt get key)
   1c1
   < "value1"
   ---
   > "value2"
