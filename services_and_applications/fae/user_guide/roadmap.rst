Roadmap
=======

Planned features and improvements for FAE. What FAE cannot do today is
listed in the Limitations section of each User Guide page, for example
:ref:`daemon <daemon-limitations>`, :ref:`HPC <hpc-limitations>` and
:ref:`plugins <plugin-limitations>`.

Extended Attribute (xattr) File Tagging
---------------------------------------

**Status**: Planned

Currently, FAE tracks file moves using a combination of content hashes, filenames, inode comparison, and directory children hashes. This works well for most cases but has limitations:

- Cross-filesystem moves cannot use inode comparison
- Empty files and directories rely solely on name matching, which can produce incorrect associations

The planned improvement will tag files with extended attributes (xattr) on the filesystem, providing a persistent identifier that survives moves across filesystems. This will significantly improve tracking fidelity for edge cases. Note, this only works on network file systems were user defined xattributes are turned on and or supported. In many cases, HPC admins will turn off such features due to performance concerns.

W3C Provenance Support
----------------------

**Status**: Planned

Support for W3C PROV-O provenance modeling, enabling FAE to capture and express data lineage in a standardized format. This will allow users to:

- Track which processes produced which files
- Record input/output relationships between datasets
- Export provenance graphs compatible with other PROV-compliant tools

This feature is designed to better support reproducibility requirements in AI workflows and integrate with the broader OLCF data management ecosystem.

Schema Validation
-----------------

**Status**: Planned

Support for defining and validating metadata schemas, ensuring consistency across datasets and enabling:

- Required field enforcement
- Type validation for metadata values

This will be particularly valuable for collaborative projects and datasets intended for publication on Constellation.

See Also
--------

* :doc:`about`: the project and its goals
* :doc:`daemon`: how moves are matched today
* :doc:`publishing`: publishing datasets on Constellation
