Error Handling
==============

Every command reports a concise error when it fails, never a Python
traceback. Error messages and exit codes are described with each command,
and the shared codes in :ref:`exit-codes`. The examples in the final appendix come from
the regression tests that hold FAE to this: each shows a command that is
expected to fail, and what it says instead.

See :ref:`appendix_tracebacks` for the complete test cases.
