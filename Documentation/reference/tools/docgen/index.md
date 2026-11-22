# tools / docgen

[Reference](../../index.md) › [tools](../index.md) › [docgen](index.md)

The documentation generator: reads the sources and writes the reference pages of the Documentation folder.

## Files

- [`jsparse.py`](detail-1.md) — Reads one JavaScript source file: its @file description and its documented top-level declarations.
- [`jsfile.py`](detail-1.md) — Parses a JavaScript source file into its description and its top-level declarations (with their JSDoc, when there is one).
- [`jstypes.py`](detail-1.md) — Reads the @typedef blocks of a JavaScript file: the shapes of the data the functions exchange.
- [`cssfile.py`](detail-1.md) — Reads a CSS file: its @file description and how many rules it holds.
- [`pyfile.py`](detail-1.md) — Parses a Python source file with the ast module: its description and its documented classes and functions.
- [`testfile.py`](detail-1.md) — Reads a test file: the description of the file and the sentence of every test.
- [`source.py`](detail-1.md) — Walks a folder of the repository through its index.json files and parses every file into {about, items}.
- [`docs.py`](detail-1.md) — Turns the parsed items of a source file into lines of Markdown: a signature, a description, one line per parameter.
- [`paginate.py`](detail-1.md) — Cuts a list of Markdown blocks into pages of at most PAGE_LINES lines, without ever splitting a block.
- [`pages.py`](detail-1.md) — Writes the pages of one folder of the reference: an overview (what the folder is for, its sub-folders and files) and the details of its files.
- [`reference.py`](detail-1.md) — Builds every page of Documentation/reference/ from the sources.
- [`writer.py`](detail-2.md) — Writes the generated pages into Documentation/reference/, removes the pages that are no longer generated, or only checks that they are up to date.

[detail-1.md →](detail-1.md)
