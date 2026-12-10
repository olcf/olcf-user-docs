Moving Files
============

Files are moved with the ordinary ``mv`` command, and the FAE daemon carries
their metadata to the new path. Introduced in
:doc:`../../user_guide/daemon`. The examples in the final appendix come from the test
suite.

How It Works
------------

* **What triggers it.** Any move or rename the filesystem reports: ``mv``,
  ``git mv``, a file manager or a script. There is no FAE command for moving.
* **What it needs.** A daemon running on the machine where the move
  happens, watching the repository: run ``fae init`` in it once yourself.
* **What moves.** The metadata of the file, or of a directory and everything
  in it, within a repository or between repositories, including into or out
  of a nested one. A file moved onto one that has metadata replaces it.
* **What is not followed.** Moves made while no daemon is running, moves on
  another machine, moves to a directory outside every repository, and
  hard-linked files. Their metadata stays at the old path, and
  ``fae status`` reports it as orphaned.

See :ref:`move-matching` for how the daemon recognises a moved file.

See :ref:`appendix_mv` for the complete test cases.
