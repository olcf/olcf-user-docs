.. Generated from fae-docs-olcf docs/introduction.rst by scripts/sync_to_olcf.py. Edit it there.

FAE in Brief
============

FAE (File Attribute Extensions) is a lightweight, Python-based command-line
tool, with an optional background daemon, that records metadata about your
files in a ``.fae`` directory next to them. It needs no server and no network, so it
works wherever you can run a command, including login, data-transfer and
compute nodes. This page is all you need to follow the rest of this guide; the
full documentation is at `FAE documentation <https://ornl.github.io/fae-docs/index.html>`__.

What FAE Does
-------------

* **Records metadata for files.** Each tracked file carries keys and values
  in the terms of your own field, such as ``experiment.type`` or
  ``author``. The files themselves are never modified.
* **Searches that metadata.** ``fae <path> find`` selects files by what is
  recorded about them, without opening the files.
* **Extracts metadata with plugins.** A plugin reads a standard file format
  and records what it finds.
* **Moves metadata with files.** ``fae <path> mv <dest>`` moves a file or
  directory and its metadata in one command, on any node. A background
  daemon can also follow plain ``mv``, but only on the node where it runs; on
  OLCF systems, turn it off and use ``fae mv`` (see :doc:`olcf`).

How It Is Organised
-------------------

A **repository** is the directory tree below a ``.fae`` directory. ``fae
init`` creates one; every file under it can then carry metadata. The metadata
is plain JSON inside ``.fae``, so a repository can be copied, archived,
transferred or committed to git together with, or apart from, the data it
describes. Your own settings and the daemon's state live in ``~/.fae-global``.

A First Session
---------------

.. code-block:: console

   $ pip install fae-metadata
   $ fae setup --no-daemon
   $ cd my_dataset
   $ fae init
   $ fae data/nd_001.h5 set 'experiment.type=neutron_diffraction'
   $ fae . -r find '.experiment.type == "neutron_diffraction"'
   data/nd_001.h5

.. note::

   **Unverified example.** It is a sketch of the commands, written for this
   introduction rather than recorded from a run. See `Installation <https://ornl.github.io/fae-docs/user_guide/installation.html>`__ and `Quickstart <https://ornl.github.io/fae-docs/user_guide/quickstart.html>`__
   for verified steps.

``fae setup --no-daemon`` sets FAE up without its daemon, as advised on OLCF
systems (see :doc:`olcf`). ``set`` records a key, a dot makes a nested key,
and ``-r`` makes ``find`` look through the whole tree below ``.``. More: `Concepts <https://ornl.github.io/fae-docs/user_guide/concepts.html>`__, `Basic usage <https://ornl.github.io/fae-docs/user_guide/basic_usage.html>`__ and
`the find reference <https://ornl.github.io/fae-docs/api/find/index.html>`__.

FAE and Constellation
---------------------

FAE complements *Constellation*, the OLCF data publishing platform.
Constellation publishes and describes datasets as a whole; it does not provide
search over the domain-specific metadata of the individual files inside a
dataset. FAE fills that gap: the keys and values recorded for each file,
whether set by hand or extracted by a plugin, can be searched with ``fae
<path> find`` using the terms of the user's own scientific domain. A dataset
published on Constellation can include its ``.fae`` directory, and anyone who
downloads that directory can search the metadata of the individual files
before downloading the data itself.

See :doc:`publishing` for publishing a dataset with its metadata and
searching a downloaded one.

See Also
--------

* :doc:`olcf`: FAE on OLCF systems
* :doc:`publishing`: publishing a dataset with its metadata
* `The full FAE documentation <https://ornl.github.io/fae-docs/index.html>`__
