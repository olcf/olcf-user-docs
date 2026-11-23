Attempting to remove a key that doesn't exist should fail

.. code-block:: console

   $ fae_rm_attr 'fruits.txt' '.nonexistent'
   Exit code: 1
   Traceback (most recent call last):
     File "/home/brownjs/software/open/fae_all/fae_venv/bin/fae", line 6, in <module>
       sys.exit(main())
                ^^^^^^
     File "/home/brownjs/software/open/fae_all/fae/bin/fae_exec.py", line 13, in main
       args.run()
     File "/home/brownjs/software/open/fae_all/fae/fae/arguments.py", line 429, in run
       asyncio.run(run_commands(args))
     File "/usr/lib/python3.12/asyncio/runners.py", line 195, in run
       return runner.run(main)
              ^^^^^^^^^^^^^^^^
     File "/usr/lib/python3.12/asyncio/runners.py", line 118, in run
       return self._loop.run_until_complete(task)
              ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
     File "/usr/lib/python3.12/asyncio/base_events.py", line 691, in run_until_complete
       return future.result()
              ^^^^^^^^^^^^^^^
     File "/home/brownjs/software/open/fae_all/fae/fae/arguments.py", line 359, in run_commands
       await cmd.execute()
     File "/home/brownjs/software/open/fae_all/fae/fae/metadata_actions/remove.py", line 187, in execute
       await metadata.apply_and_save(lambda m: m.remove(self._keys))
     File "/home/brownjs/software/open/fae_all/fae/fae/metadata.py", line 551, in apply_and_save
       await result
     File "/home/brownjs/software/open/fae_all/fae/fae/metadata.py", line 694, in remove
       deep_remove_by_path(self._user_metadata, keys)
     File "/home/brownjs/software/open/fae_all/fae/fae/metadata.py", line 171, in deep_remove_by_path
       raise MetadataException(f"Key not found: {final}")
   fae.metadata.MetadataException: Key not found: nonexistent
   Command failed with expected error
