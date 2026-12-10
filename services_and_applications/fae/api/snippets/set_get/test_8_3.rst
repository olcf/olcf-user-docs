Create and access very deeply nested structure

.. code-block:: console

   $ fae "nested.txt" set 'a.b.c.d.e.f="deep"'

.. code-block:: console

   $ fae "nested.txt" get "a.b.c.d.e.f"
   "deep"
