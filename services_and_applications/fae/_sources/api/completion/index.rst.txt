Tab Completion
==============

FAE completes metadata keys and values as you type, from a per-repository
cache. Introduced in :doc:`../../user_guide/completion`. The examples at the
end come from the test suite.

How It Works
------------

* **Setting it up.** ``fae setup`` adds a completion line to ``~/.bashrc`` or
  ``~/.zshrc``; open a new shell afterwards.
* **Where suggestions come from.** The tab-completion cache of the
  repository you are completing in. ``set`` and ``ingest`` add the keys and
  values they write.
* **What does not update it.** ``edit`` and ``rm`` do not change it, so keys
  added with ``edit`` are not offered, and removed keys and values are still
  offered, until ``fae cache build`` rebuilds it from the metadata.
* **Checking it.** ``fae cache status tab-completion`` shows what the cache
  holds (see :ref:`cmd-fae-cache`).

See :ref:`appendix_completion` for the complete test cases.
