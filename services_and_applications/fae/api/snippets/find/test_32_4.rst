-r must come before the command; after find it is an unrecognized argument, exit 2

.. code-block:: console

   $ fae books find -r 'k' 2>&1; echo "exit=$?"
   usage: fae [-h] [--recursive] path <action> ...
   fae: error: unrecognized arguments: -r
   exit=2
