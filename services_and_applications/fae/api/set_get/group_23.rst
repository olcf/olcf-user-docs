.. _examples_set_get_group_23:

Real-World Scenarios
====================

Tests practical metadata use cases that represent actual usage patterns.

DESIGN DECISIONS:

- Document metadata (title, author, dates, tags, version)
- Photo metadata (camera, location, people, rating)
- Configuration data (database settings, feature flags)
- Nested structures that mirror real-world hierarchies

These tests validate that the system works for its intended purposes,
not just that individual features work in isolation.


.. _example_set_get_test_23_1a:

Document metadata - title
~~~~~~~~~~~~~~~~~~~~~~~~~

Store and retrieve document title

**Get metadata:**

.. code-block:: console

   $ fae "document.pdf" get "document"
   {
       "title": "Annual Report 2024",
       "author": "Jane Smith",
       "created": "2024-01-15",
       "tags": [
           "finance",
           "quarterly",
           "public"
       ],
       "version": 2.1,
       "draft": false
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_23_1a``.


.. _example_set_get_test_23_1b:

Document metadata - tags
~~~~~~~~~~~~~~~~~~~~~~~~

Store and retrieve document tags

**Get metadata:**

.. code-block:: console

   $ fae "document.pdf" get "document"
   {
       "title": "Annual Report 2024",
       "author": "Jane Smith",
       "created": "2024-01-15",
       "tags": [
           "finance",
           "quarterly",
           "public"
       ],
       "version": 2.1,
       "draft": false
   }

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_23_1b``.


.. _example_set_get_test_23_2:

Photo location metadata
~~~~~~~~~~~~~~~~~~~~~~~

Store and retrieve photo location information

**Get metadata:**

.. code-block:: console

   $ fae "photo.jpg" get "photo.location.name"
   "New York City"

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_23_2``.


.. _example_set_get_test_23_3:

Config database port
~~~~~~~~~~~~~~~~~~~~

Store and retrieve configuration values

**Get metadata:**

.. code-block:: console

   $ fae "config.yaml" get "config.database.port"
   5432

.. admonition:: Test Status
   :class: tip

   ✓ This example is verified by test ``test_23_3``.

