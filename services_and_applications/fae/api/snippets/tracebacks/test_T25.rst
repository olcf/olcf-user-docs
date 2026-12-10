An unmatched --from input must be a warning, not PluginManagerInferenceRuntimeException.

.. code-block:: console

   $ cd 'actions' && fae ./tracked.txt ingest --from ./source.unknown; echo "exit=$?"
   WARNING ./source.unknown: no ingest plugin in actions matches this input.
     Name one explicitly with --use <plugin>, or see `fae plugin ls`.
   exit=0
