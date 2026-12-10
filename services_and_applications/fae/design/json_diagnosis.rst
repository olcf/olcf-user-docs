Diagnosing Damaged JSON Documents
=================================

When stored JSON is damaged, FAE names the file on disk, locates the parser
error and shows nearby text. Use that location to repair the document before
retrying the command.

The Problem
-----------

One stray word typed into a metadata shard produced this from ``fae
status``:

.. code-block:: text

   Damaged Metadata
       cat.txt  (user document: malformed JSON: Expecting property name enclosed in double quotes: line 15 column 2 (char 306))
       dog.txt  (user document: malformed JSON: Expecting property name enclosed in double quotes: line 15 column 2 (char 306))
       ... five more identical lines ...

Seven files were listed, but only one file on disk was broken --
``.fae/metadata/user/00000000.json`` -- and the report never named it, never
showed the text at the fault, and did not say which entry the damage was in.
A shard holds up to ~1,024 entries, so the same line could repeat a thousand
times. Other commands said less: ``get`` printed "holder is not valid JSON",
``find`` only counted skipped files, ``fae edit`` crashed with a traceback,
and a damaged ``.fae/local.json`` silently made the repository private.

Goals
-----

* Name the file on disk that is broken, say where the parser stopped, show
  the text there, and name the entry the fault is likely in.
* Keep the change small, and handle the problem one way.
* Cost nothing when nothing is wrong.

The Design
----------

**One module, two forms of one explanation.** ``json_diagnosis`` produces:

* the **short form**, one line, for messages printed per file::

     Expecting property name enclosed in double quotes at line 15, column 2

* the **long form**, for the places a person reads to find out what is
  wrong::

     malformed JSON at line 15, column 2: Expecting property name enclosed in double quotes
         14 |         "v": 2,
         15 |  dlf       "record": {
            |  ^
     likely in: cat.txt

The excerpt escapes control characters and windows long lines around the
fault, since a document saved through ``fae edit`` may be one long line. The
*likely* entry is the top-level key whose value contains the fault, found by
a small scanner that tracks strings and bracket depth. A uuid is turned into
the tracked path through the mapping. It is only ever *likely*: a missing
``}`` in one entry makes the parser fail inside the next.

**The parse error is kept, and explained where it is reported.** A
``json.JSONDecodeError`` already carries the text it failed on (``.doc``) and
the position. ``JsonSerializer`` used to replace it with a bare message. It now
raises ``from`` it and puts the short form in its own message, so:

* every message that already includes the serializer's error -- ``get`` and
  ``set`` per file -- gains the position with no change of its own;
* ``exceptions.report``, which prints every refusal the CLI catches, walks
  the exception's cause chain for that error and the file it came from
  (``path`` or ``holder``) and adds the long form. Commands that re-raise a
  corrupt-file error as their own refusal keep it as the cause, so they are
  explained too. Any other exception prints exactly as before.

Nothing is diagnosed on a healthy read, and nothing is diagnosed that is not
printed.

Where Each Command Says It
--------------------------

* **A command that cannot continue** (``set`` on a damaged shard, ``edit``,
  anything reading a damaged mapping) reports the refusal with the long form
  appended, through ``exceptions.report``.
* **Batch reads** (``get``, ``set`` over several files) print one line per
  file and continue, as they always did. The line now carries the short
  form, so it names the shard *and* the position.
* **find** keeps searching, as before. It now also prints one ``ERROR`` per
  damaged file -- the shard, with the short form -- before saying how many
  files it skipped.
* **fae status** and **fae cache build** report a file that will not parse
  once, with the long form and every tracked file it makes unreadable,
  instead of one line per file. Damage confined to one entry is still one
  line for that file. Both use ``metadata_damage.holder_blocks``, so they
  describe a broken file identically.
* **.fae/local.json** still falls back to private: refusing to run over a
  machine-local hint would be worse. ``SharePolicy.load`` now warns, with the
  short form, once per process. Every command reads the policy (the umask
  backstop runs first), so every command that needs the file says so.

What It Does Not Cover
----------------------

The other documents whose readers fall back silently -- ``subrepo.json``, the
ingest registry, the status summary, the value-completion cache -- are
unchanged. Settings files already warn. If one of these needs to speak up, the
pattern is the one ``local.json`` uses: keep the fallback, warn once with the
short form.

Three failures were fixed on the way, because an explanation is no use after
a traceback: ``fae edit`` on a damaged shard raised uncaught (the CLI now
catches the stores' base exception), a damaged mapping ``manifest.json``
raised a bare ``JSONDecodeError`` (it is now the usual corrupt-file refusal),
and a shard found damaged while *writing* was named after the lock manager's
temporary copy (it is now named after the shard).

Appendix: Test Coverage
-----------------------

``tests/test_json_diagnosis.py`` covers both forms on strings and files
(indented and compact JSON, long lines, strings that contain braces and
quotes, truncation, control characters, uuid-to-path naming),
``exceptions.report`` and the cause chain, and end to end through the CLI:
``get`` per file, ``find``'s one line per shard, ``edit`` no longer crashing,
and ``local.json`` named once per command. ``tests/test_status_damage.py``
and ``tests/test_action_cache.py`` cover one block per broken file.
