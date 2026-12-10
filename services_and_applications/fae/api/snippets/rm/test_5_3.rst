Removing one key should not affect sibling keys

.. code-block:: console

   $ fae nested.txt set '.user.profile.name="John"'

.. code-block:: console

   $ fae nested.txt set '.user.profile.email="john@example.com"'

.. code-block:: console

   $ fae nested.txt set '.user.settings.notify=true'

.. code-block:: console

   $ fae nested.txt rm '.user.profile.email'

.. code-block:: console

   $ fae nested.txt get
   {
       "user": {
           "profile": {
               "name": "John"
           },
           "settings": {
               "notify": true
           }
       }
   }
