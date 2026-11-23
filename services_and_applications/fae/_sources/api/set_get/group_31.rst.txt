.. _examples_set_get_group_31:

Pipe Integration Scenarios
==========================

Tests complete workflows combining multiple pipe operations.

DESIGN DECISIONS:

- Read, modify, save workflows work end-to-end
- Backup metadata via pipe to file works
- Batch loading from files works
- Export to different formats (CSV-like) via jq
- Conditional updates via pipe chains work

These tests validate real-world workflow patterns that combine
multiple features into complete use cases.


.. _example_set_get_test_31_1:

Read, modify, save scenario
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Complete workflow: read JSON file, modify, save to metadata

**Command:**

.. code-block:: console

   $ echo '{"version": 1, "status": "draft"}' > draft.json

**Command:**

.. code-block:: console

   $ cat draft.json | jq '.version = 2 | .status = "published"' | fae pipe_scenario1.txt set

**Get metadata:**

.. code-block:: console

   $ fae pipe_scenario1.txt get version
   2

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_31_1``.


.. _example_set_get_test_31_2:

Backup metadata via pipe
~~~~~~~~~~~~~~~~~~~~~~~~

Export metadata to backup file

**Set metadata:**

.. code-block:: console

   $ fae pipe_backup_src.txt set '{"important": "data", "backup": true}'

**Get metadata:**

.. code-block:: console

   $ fae pipe_backup_src.txt get > backup.json

**Command:**

.. code-block:: console

   $ cat backup.json
   {
       "important": "data",
       "backup": true
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_31_2``.


.. _example_set_get_test_31_3:

Batch set from file
~~~~~~~~~~~~~~~~~~~

Pipe a JSON file into set with cat, setting several keys at once

**Command:**

.. code-block:: console

   $ echo '{"batch": true, "items": ["one", "two", "three"], "count": 3}' > batch.json

**Command:**

.. code-block:: console

   $ cat batch.json | fae pipe_batch.txt set

**Get metadata:**

.. code-block:: console

   $ fae pipe_batch.txt get count
   3

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_31_3``.


.. _example_set_get_test_31_4:

Export to CSV-like format
~~~~~~~~~~~~~~~~~~~~~~~~~

Transform metadata to CSV via jq

**Set metadata:**

.. code-block:: console

   $ fae pipe_export.txt set '{"name": "test", "value": 123, "active": true}'

**Get metadata:**

.. code-block:: console

   $ fae pipe_export.txt get | jq -r 'to_entries | .[] | "\(.key),\(.value)"'
   name,test
   value,123
   active,true

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_31_4``.


.. _example_set_get_test_31_5:

Conditional update via pipe
~~~~~~~~~~~~~~~~~~~~~~~~~~~

Update value only if condition is met

**Set metadata:**

.. code-block:: console

   $ fae pipe_conditional.txt set '{"count": 5, "threshold": 10}'

**Get metadata:**

.. code-block:: console

   $ fae pipe_conditional.txt get | jq 'if .count < .threshold then .count = .count + 1 else . end' | fae pipe_conditional.txt set

**Get metadata:**

.. code-block:: console

   $ fae pipe_conditional.txt get count
   6

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_31_5``.

