Sharing a Repository With a Group
=================================

A FAE repository is private by default, unless ``fae init`` runs in a
directory an administrator has prepared for sharing (see
`Sharing at fae init`_). ``fae share`` makes that decision explicit and
durable: it records which POSIX group a repository belongs to, applies the
matching group and mode to the whole ``.fae`` tree, and keeps every file FAE
creates afterwards conforming to that decision.

Full syntax, options, exit codes and the modes applied: :ref:`cmd-fae-share`.

.. Example output on this page not taken from a test is verified by hand against the release these docs describe; pending
   test-suite snippets. Paths
   are shown as /path/to/project and the group as <group>.

Why a Command Is Needed
-----------------------

A private repository's ``.fae`` directory is owner-only (``0700``), so
nobody else can reach anything inside it. To share one, every file inside
``.fae`` must stay readable and writable by the group, whoever wrote it last.
Without a recorded policy, the group and modes of those files would depend
on each writer's group and umask.

.. note::

   The sharing policy decides the group and mode of everything under
   ``.fae``. (FAE's per-user files outside repositories, such as
   ``~/.fae-global``, are always private to their user.)

Shared Project Spaces on HPC Systems
------------------------------------

On HPC systems, a research project is usually given a shared *project space*:
a directory on the parallel filesystem that belongs to the project's Unix
group, with the setgid bit set so that everything created inside it is owned
by that group. Everyone on the project reads and writes data there.

FAE is designed for that layout. When ``fae init`` runs in a directory that
has both the setgid bit and group write, the repository is shared with that
directory's group from the start, and every member of the group can use it.
A directory without both bits gives a private repository, which other users
cannot write to. For using a shared repository across many nodes, see
:doc:`hpc`.

.. warning::

   **Sharing a repository gives every member of the group everything FAE
   stores about the files in it, not just the tags people set.** That is:

   * **the user metadata**: every key any member set, and every key an
     ingest plugin extracted;
   * **the path and name of every tracked file**, from the mapping;
   * **a content hash of every tracked file** (BLAKE3), from the FAE
     records.

   Every file under ``.fae`` is readable and writable by the group. Access is
   all or nothing: every member can both read and change all of it,
   including metadata another member wrote. In a repository whose root was
   prepared as ``2775``, **every user on the system can read it as well**
   (see `Sharing with a group`_).

   A content hash can confirm a guess about a file's contents and reveals
   every change to it, so it is sensitive even when the file itself is not
   shown. For that reason FAE refuses to record a file that the group could
   not read on its own (see `Files the group cannot read`_).

The Sharing Policy
------------------

A policy is one of two things:

**private**
   Only the user who owns the repository can use it. What enforces this is
   the mode of the ``.fae`` directory itself: ``0700``, owner only. ``fae
   init`` sets it whenever it records a private policy, whatever the user's
   umask, and ``fae share set --private`` sets it on an existing repository.
   Because nobody else can enter ``.fae``, nobody else can read the paths,
   hashes or metadata inside it, and nobody else can write to it.

   A private policy does **not** assign a group. FAE never changes the group
   of a private ``.fae``: it keeps whatever group the system gave it when it
   was created, and ``share set --private`` leaves the group as it was. So if
   Bob runs ``fae init`` in a plain directory of his own, ``.fae`` belongs to
   Bob and his own group. If he runs it in a setgid project directory
   *without* group write, ``.fae`` may carry the project group, but mode
   ``0700`` still keeps every group member out. In both cases the group has
   no effect while the repository is private.

   Inside ``.fae``, FAE keeps no particular modes for a private repository;
   new files get modes from the writing user's umask. They are reachable
   only through the owner-only ``.fae`` directory.

**shared with a group**
   FAE assigns an explicit group and an explicit mode to every entry it
   creates under ``.fae``. Directories carry the setgid bit so new entries
   inherit the group automatically.

The policy is stored in ``.fae/local.json``, for example
``{"version": 1, "share": {"policy": "shared", "group": "avengers",
"dir_mode": "2770", "file_mode": "0660"}}``. Three properties of that file
matter in practice:

* It is local to the machine. ``.fae/local.json`` is listed in
  ``.fae/.gitignore`` and is never committed, because git preserves neither
  group ownership nor setgid bits, and the recorded group may not exist on
  the destination system at all.
* The group is recorded by **name**, not by numeric gid, and is resolved at
  runtime.
* The record is validated against the tree it describes. A recorded group
  that no longer matches what is on disk is reported and treated as unshared
  until it is repaired, never assumed to still be in force.

Example: Bob and Sally in the Phoenix Project
---------------------------------------------

Bob and Sally are both members of the ``avengers`` group. Their project space
is ``/project/phoenix``, prepared the usual way: owned by ``avengers``, mode
``2770``.

**Bob creates the repository.** Because the directory is prepared for
sharing, ``fae init`` records a shared policy with no further steps:

.. code-block:: console

   bob$ cd /project/phoenix
   bob$ fae init
   bob$ fae share status          # reports: shared with avengers

**Sally joins.** She runs ``fae init`` in the same directory. This does not
re-create or change the repository, or its sharing policy; it adds the
repository to Sally's own list of repositories. Every member needs to do this
once: without it, ``set``, ``get`` and ``find`` still work, but Sally's daemon
does not watch the repository, so files she moves there lose their metadata
and the hashes of files she edits are not updated.

.. code-block:: console

   sally$ cd /project/phoenix
   sally$ fae init

.. note::

   **Unverified example.** It needs a second user, which could not be run here; one user playing
   both roles gave the results described.

**Both work with the same metadata.** Each sees what the other wrote:

.. code-block:: console

   bob$ fae ./a.txt set 'owner="bob"'
   sally$ fae ./a.txt get owner
   "bob"

   sally$ fae ./b.txt set 'owner="sally"'
   bob$ fae ./b.txt get owner
   "sally"

.. note::

   **Unverified example.** It needs a second user, which could not be run here; one user playing
   both roles gave the results described.

Both can also write to the same file's metadata at the same time; one waits
for the other, and both changes land (see :doc:`architecture`).

**Each runs their own daemon.** Bob's and Sally's daemons can watch the same
repository side by side, and stopping one does not affect the other.

**Someone outside the group is refused.** In a group-only (``2770``)
repository, a user who is not in ``avengers`` cannot read, set or remove
metadata. Every command fails with exit code ``77`` and an error naming the
group, and nothing in the repository changes:

.. code-block:: text

   ERROR access denied to this repository

     This repository is shared with the group 'avengers', and you are
     not a member of it.

     repository:   /project/phoenix/.fae
     your groups:  ...

     Ask an administrator to add you to 'avengers', then try again.

In a ``2775`` repository, outsiders can read the metadata; only writing is
refused with ``77``.

**Bob takes the repository private.** ``fae share set --private`` makes
``.fae`` owner-only (``0700``) so only Bob can enter it. The group on ``.fae``
stays ``avengers``; it is the mode that shuts Sally out, and she can no longer
read the metadata. She gets the same ``77`` error as an outsider, which says
she is not a member of ``avengers``, although she is; it is the repository
that has stopped being shared. Re-sharing restores her access:

.. code-block:: console

   bob$ fae share set --private
   sally$ fae ./a.txt get          # fails: the repository is private
   bob$ fae share set avengers
   sally$ fae ./a.txt get          # works again

.. note::

   **Unverified example.** It needs a second user, which could not be run here; one user playing
   both roles gave the results described.

**A copy or clone is not shared.** The policy is stored per machine and is
not committed to git. Sally has no access to a fresh clone of the repository
until someone runs ``fae share set avengers`` in it. Whoever clones it should
decide its policy straight away (see `After copying or cloning a
repository`_).

Example: What Bob's Umask Means for Sally
-----------------------------------------

Bob wants Sally to edit metadata, while keeping the project hidden from
users outside ``avengers``. He chooses a shared policy with directories
``2770`` and files ``0660``. The leading ``2`` sets setgid: new entries inherit
the directory's group. It does not make Sally the owner of Bob's files.
Directory read lists names, execute permits traversal, and write with execute
permits creating, renaming and deleting entries. File read and write control
reading and changing the file's contents.

* **Bob uses umask 077.** Ordinarily a new file starts as ``0600`` and Sally
  cannot read it. Under the shared FAE policy, FAE maintains ``0660`` on its
  metadata files and ``2770`` on directories, so Sally can read and update
  Bob's metadata despite his restrictive umask.
* **Sally uses umask 022.** Ordinary files she creates may be readable by
  everyone. FAE still applies the recorded modes under ``.fae``; outsiders
  cannot traverse its ``2770`` directories. The policy does not change the
  permissions of Sally's scientific data outside ``.fae``.
* **Bob wants Sally to read but not edit.** Group sharing does not provide
  that role: members get read and write access to all metadata. A ``2775``
  policy allows outsiders to read, but members still have write access.
* **Bob makes the repository private.** Mode ``0700`` on ``.fae`` prevents
  Sally from traversing it, even if she owns some files deeper inside. POSIX
  checks every directory on the path. Other copies Sally already made remain
  hers; changing permissions cannot revoke downloaded information.
* **Bob tries to repair Sally's file modes.** Membership in ``avengers`` lets
  him write a group-writable file, but does not generally let him ``chmod``
  a file Sally owns. Sally must repair her entries if FAE reports them during
  ``fae share set``. Directory write can also permit replacing or deleting a
  file without owning it, so shared metadata requires mutual trust.

These scenarios describe standard POSIX mode bits. Parent directory access,
filesystem ACLs and site policies can further affect effective access. An
umask only removes permissions at creation; it neither changes existing files
nor grants access through an inaccessible parent directory.

.. note::

   **Unverified example.** These scenarios require two user accounts and the
   project group's permissions on a shared filesystem.

Managing the Sharing Policy
---------------------------

At a terminal, ``fae share set`` lists the permission changes it will make
and asks first; without a terminal it goes ahead, and ``--yes`` skips the
question (see :ref:`cmd-fae-share`).

Checking the Current Policy
^^^^^^^^^^^^^^^^^^^^^^^^^^^

``status`` reports the recorded policy and whether the tree matches it. It
makes no changes.

.. include:: ../api/snippets/tracebacks/test_T01.rst

``declared`` is the recorded policy and ``effective`` is who can actually
reach the metadata, with ``(CONFLICT)`` when the two disagree. ``tree`` says
whether the on-disk modes conform. ``exposed`` lists tracked files the group
cannot read, whose metadata is therefore readable by more people than the
files themselves; widen those files' permissions or go private to repair it.

Sharing With a Group
^^^^^^^^^^^^^^^^^^^^

``set <group>`` records a new policy and applies it across the entire ``.fae``
tree in one operation.

.. code-block:: console

   $ fae share set avengers
   policy:  shared with avengers
            directories 2770, files 0660
   tree:    <n> entries updated

The modes come from the repository root. FAE reproduces what the
administrator prepared rather than imposing its own choice:

* If the repository root has the setgid bit **and** group write, FAE copies
  its mode. A ``2770`` root gives directories ``2770`` and files ``0660``
  (group only). A ``2775`` root gives ``2775`` and ``0664``, so the metadata
  is readable by everyone, and ``fae share status`` reports the effective
  audience as ``everyone``.
* Otherwise, for example a fresh clone whose root is a plain ``0755``
  directory, FAE uses the conservative default: directories ``2770`` and
  files ``0660``. The example above is this case.

Inside a private repository, FAE keeps a file's mode when it rewrites the
file; only new files and directories take their mode from the writer's umask.

Files take the directory mode without the setgid and execute bits. The setgid
bit on directories is not optional and is applied whether or not the root
had it, because it is what causes entries created later to inherit the group
without every write site in FAE having to change the group explicitly.

The modes are decided once, when sharing is established or the group changes.
Re-running ``fae share set <group>`` for the group already recorded keeps the
recorded modes, so repairing a tree never silently changes who can read it.

You must be a member of the group you are sharing with (otherwise exit
``77``), and the group must exist (otherwise exit ``1``). Either way nothing
changes:

.. code-block:: text

   You are not a member of the group: daemon
   Ask an administrator to add you, then re-run this command.

   No such group on this system: nosuchgroup
   Check the name with `getent group`, or run `id -Gn` to see the groups you belong to.

(``getent`` does not exist on macOS; ``id -Gn`` works everywhere.)

Sharing at fae init
^^^^^^^^^^^^^^^^^^^

``fae init`` records a shared policy on its own when the repository root has
both the setgid bit and group write, using the root's group and mode as
described above. Both are required: group write alone (``0775``) is a common
accidental mode, and setgid alone is inherited by every subdirectory of a
shared parent, so either alone would share repositories nobody meant to
share. Any other root starts private.

.. include:: ../api/snippets/set_get/test_43_1.rst

.. include:: ../api/snippets/set_get/test_43_4.rst

To share a project area from the start, prepare its directory (group, setgid,
group write) before running ``fae init``.

A directory with setgid but **without** group write (``2750``) gives a
private repository: ``.fae`` keeps the directory's group but is owner-only,
and the files FAE creates inside it get your own primary group.

Repairing Drift
^^^^^^^^^^^^^^^

``fae share set`` with no argument walks the ``.fae`` tree again and brings
every entry back to the recorded policy. Use it after a restore from backup, after a bulk copy that
did not preserve modes, or after any manual ``chmod`` or ``chgrp``.

Every step is an absolute assignment rather than a relative change, so a run
that is interrupted partway leaves a tree that a second run converges. Running
it on a conforming tree is a no op.

``fae share status`` shows the entries that have drifted:

.. code-block:: text

       tree         2 entries do not conform
                    2755 -> 2770  .fae/schema
                    0640 -> 0660  .fae/mapping/0000.json
       to repair    fae share set

.. code-block:: console

   $ fae share set
   tree:    <n> entries repaired

In a private repository, the same command closes anything left open to the
group instead (``tree:    N closed to the group``).

Stopping Sharing
^^^^^^^^^^^^^^^^

.. code-block:: console

   $ fae share set --private --yes
   policy:  private
   tree:    <n> closed to the group

Recording a private policy only stops FAE from *maintaining* group modes. It
does not by itself remove the access already granted, so ``set --private`` also
closes the tree on disk: directories become ``0700`` and files become
``0600``.

.. note::

   ``set --private`` clamps existing entries to ``0700`` and ``0600``, which may
   be stricter than the modes the repository had before it was ever shared.
   New files created afterwards revert to umask derived modes, so the tree is
   not guaranteed to be internally uniform after this operation.

Group ownership is deliberately **not** changed. On a project filesystem the
group is frequently the only thing making a directory writable at all, and
changing it back is both destructive and often not permitted. Removing the
group access bits is sufficient and is reversible.

After Copying or Cloning a Repository
-------------------------------------

The sharing policy is not committed, and git preserves neither group
ownership nor setgid bits, so a fresh clone or copy is **not** shared with
the group. It is not necessarily private either: git creates the files with
your umask, so with a common umask such as ``022`` the clone's ``.fae`` can
be read by everyone on the machine. ``fae share status`` reports this:

.. code-block:: console

   $ cd cloned-project
   $ fae share status

   Share policy
       declared     private
       effective    everyone (CONFLICT)
       .fae mode    0755
       consequence  anyone on this machine can read every key and value in this repository
       to repair    make the filesystem match the record:
                        fae share set --private
                    or make the record match the filesystem:
                        fae share set --adopt
       tree         <n> entries are readable beyond you
                    0755  .fae
                    0644  .fae/.gitignore
                    ...
                    ... and <n> more
       exposed      none

Decide straight away: ``fae share set --private`` to keep it to yourself, or
``fae share set avengers`` to share it with the group. See also
:ref:`versioning-with-git`.

Despite the suggestion, ``--adopt`` cannot record a ``.fae`` that everyone can
read, because a policy names one group. It refuses with exit code ``78``:

.. code-block:: text

   cannot adopt a world-readable .fae

     .fae is 0755, which lets every user on this machine read
     the metadata. A sharing policy can name one group; it cannot say
     "and everyone else".

     Narrow it first, then adopt:
       chmod o-rx /path/to/project/.fae
       fae share set --adopt

``--adopt`` records whatever group and modes ``.fae`` has, including your
personal group, or a group read-only mode such as ``2750``. Check the result
with ``fae share status``.

Files the Group Cannot Read
---------------------------

Because of what sharing exposes, FAE will not record metadata for a file that
the group could not reach by itself. In a repository shared with
``avengers``, ``set`` is refused with exit code ``78`` when:

* the file is not readable by ``avengers`` (for example mode ``0600``, or
  ``0710``: run but not read), or it belongs to a different group and is not
  world-readable;
* a directory above it, up to the repository root, cannot be traversed by
  the group (for example ``2700``);
* a directory above it can be traversed but not listed (``2710``). The group
  could open the file if it knew the name, but the mapping would reveal the
  name.

The message says who can read ``.fae``, shows the modes involved, and gives
the fixes:

.. include:: ../api/snippets/set_get/test_43_2.rst

Once the group can read the file, the same command succeeds:

.. include:: ../api/snippets/set_get/test_43_3.rst

When a directory is what blocks the group, the message also names it:

.. code-block:: text

     file:        /path/to/project/d2710/f.txt  mode 0664  group <group>
     .fae:        /path/to/project/.fae  mode 2770  group <group>
     blocked at:  /path/to/project/d2710  mode 2710  group <group>
                  (directory not listable by the group '<group>')

     Fix one of:
       * give the group '<group>' access to the path:
           chmod g+rx /path/to/project/d2710
       * stop sharing this repository:
           fae share set --private

For a file that belongs to a different group, the suggested ``chmod g+r``
does not help, because the group bits apply to that other group: change the
file's group with ``chgrp``, or make it readable by everyone.

If the repository's root is ``2775``, the audience is everyone, so a file only
the group can read is refused too:

.. include:: ../api/snippets/set_get/test_43_5.rst

Nothing about a refused file is written anywhere under ``.fae``. Exit code
``78`` is distinct from ``77``: ``77`` means *you* are not allowed in this
repository, ``78`` means the repository would expose this file. Reading with
``get`` never triggers the check.

The check uses who can actually read ``.fae`` on disk, not the recorded
policy. A clone whose ``.fae`` is readable by everyone (see
`After copying or cloning a repository`_) refuses files that are not, even
though its policy says private.

**Sharing can expose files recorded earlier.** A file given metadata while
the repository was private can be one the group cannot read. ``fae share set
<group>`` does not warn about it; ``fae share status`` lists such files under
``exposed``:

.. code-block:: text

   Share policy
       declared     shared with <group>
       modes        directories 2770, files 0660
       effective    the group '<group>' (in sync)
       tree         conforms
       exposed      2 tracked paths this group cannot read
                    secret.txt  (file not readable)
                    hid/f.txt  (directory not traversable)
                    their metadata is readable by more people than they are
       to repair    widen the paths above, or fae share set --private

Entries Owned by Other Users
----------------------------

POSIX lets only an entry's owner change its mode or group. FAE takes over
entries other members own where it can, by rewriting them as every write
does. What is left (a directory, a lock file, or a file you cannot read) is
listed with its owner, and ``fae share set`` exits ``73`` rather than reporting
a converged tree. The owner can fix those entries by running ``fae share set``
themselves.
Re-running ``fae share set <group>`` for the group already recorded also
repairs the tree, and keeps the permissions recorded when sharing was
established; it never re-decides them.

Scope: What Is and Is Not Touched
---------------------------------

The policy applies to entries inside a ``.fae`` directory and nothing else.

* Your data files are never modified. FAE publishes metadata *about* them; it
  does not own their permissions.
* A path with no ``.fae`` component is out of scope by construction.
* ``~/.fae-global`` stays per user, as its recorded contract requires.
* Symlinks are neither followed nor modified. A symlink mode is not meaningful
  on Linux, and following one could walk out of the repository entirely.
* When repositories are nested, the innermost ``.fae`` wins, matching the rule
  used when FAE resolves a repository by walking upwards. See
  :doc:`subrepos`.

Troubleshooting
---------------

Status Reports a CONFLICT
^^^^^^^^^^^^^^^^^^^^^^^^^

A recorded policy can stop being honorable in two ways: the group no longer
exists on this system, or the ``.fae`` tree no longer belongs to that group.
Both happen routinely when a repository is carried to another machine or
restored from backup.

In either case FAE treats the repository as private for the purposes of
writing, so ordinary operations keep working rather than failing on every
file. ``fae share status`` reports the divergence:

.. code-block:: text

       declared     shared with nosuchgroup
       modes        directories 2770, files 0660
       effective    the group '<group>' (CONFLICT)
       .fae mode    2770
       consequence  every member of the group '<group>' can read every key and value in this repository
                    group 'nosuchgroup' does not exist on this system
                    fae is treating this repository as private until this is repaired

A plain ``fae share set`` does **not** repair it; it refuses, exits ``1``,
and says what to run. When the recorded group does not exist:

.. code-block:: text

   ERROR group 'nosuchgroup' does not exist on this system
   to re-establish:  fae share set nosuchgroup

When the group exists but ``.fae`` belongs to another group:

.. code-block:: text

   ERROR recorded group '<group>' (gid <gid>) does not match on-disk group '<other>' (gid <gid>)
   to re-establish:  fae share set <group>

Record the policy again with ``fae share set <group>`` (an existing group),
``fae share set --private``, or ``fae share set --adopt``. When the recorded
group no longer exists, the status suggestion to run ``fae share set`` with
that group fails too; choose an existing group.

A fresh clone or copy is reported the same way; see
`After Copying or Cloning a Repository`_.

A Command Fails With Exit Code 77
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``77`` means *you* are not allowed in this repository: you are not a member
of the group it is shared with, or the repository has been made private by
its owner (see the Bob and Sally example above). Retrying does not help; ask
to be added to the group, or ask the owner to share the repository again.

``set`` Fails With Exit Code 78
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

``78`` means recording the file would expose it to people who cannot read
it. Widen the file's permissions or group, or make the repository private;
see `Files the Group Cannot Read`_.

See Also
--------

* :ref:`cmd-fae-share`: syntax, options, exit codes and the modes applied
* :doc:`hpc`: shared repositories across many nodes on NFS or Lustre,
  matching user and group IDs, and repairing entries other users own
* :doc:`architecture`: who can see shared metadata, and simultaneous writers
* :doc:`subrepos`: sharing and nested repositories
* :ref:`versioning-with-git`: committing ``.fae`` to git
