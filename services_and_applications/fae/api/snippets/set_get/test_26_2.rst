Construct JSON from shell command outputs

.. code-block:: console

   $ echo "one two three" > pipe_build.txt

.. code-block:: console

   $ printf '{"name": "%s", "words": %s}\n' "$(basename pipe_build.txt .txt)" "$(wc -w < pipe_build.txt | tr -d ' ')" | fae pipe_build.txt set

.. code-block:: console

   $ fae pipe_build.txt get
   {
       "name": "pipe_build",
       "words": 3
   }
