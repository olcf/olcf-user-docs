A failing pip subprocess must be summarized without CalledProcessError.

.. code-block:: console

   $ cd 'plugins' && fae plugin install 'requirements-plugin'; echo "exit=$?"
   WARNING: Requirement '/definitely/missing-package.whl' looks like a filename, but the file does not exist
   [notice] A new release of pip is available: 25.0.1 -> 26.3
   [notice] To update, run: python -m pip install --upgrade pip
   ERROR: missing-package.whl is not a valid wheel filename.
   ERROR Installing the dependencies for bad_requirements failed (pip exited 1).
     requirements: <global-root>/.fae-global/plugins/src/ed6bde01b30722fcecac5017b16b904635a073d099e6eae56c39e49abfba4298/requirements.txt
     The plugin is installed but its environment is not usable; pip's own output above says why.
     Fix the cause, then run 'fae plugin install' to rebuild it.
   bad_requirements: unverifiable: plugin.json declares no remote
   exit=1
