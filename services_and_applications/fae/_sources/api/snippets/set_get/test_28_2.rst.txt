Pipe empty string to set (should handle gracefully)

.. code-block:: console

   $ echo '' | fae "pipe_empty_input.txt" set 2>/dev/null; fae "pipe_empty_input.txt" get "existing" 2>/dev/null
   Metadata arguments are missing.
   fae /home/brownjs/software/open/fae_all/fae_test_suite/tests/set_get/set_get_test/pipe_empty_input.txt set <metadata_args>
   "data"
   Info test - output: Metadata arguments are missing.
   fae /home/brownjs/software/open/fae_all/fae_test_suite/tests/set_get/set_get_test/pipe_empty_input.txt set <metadata_args>
   "data"
