# tools / docgen

[Reference](../../index.md) › [tools](../index.md) › [docgen](index.md)

### `writer.py`

Writes the generated pages into Documentation/reference/, removes the pages that are no longer generated, or only checks that they are up to date.

- **`existing()`** — Paths (relative to Documentation/) of the Markdown files that are in Documentation/reference/.
- **`read(path)`** — Text of a page of Documentation/ (path relative to it).
- **`differences(pages)`** — What differs between the generated pages and the disk: 'missing', 'changed' or 'stale' + the path.
- **`write(pages)`** — Brings Documentation/reference/ to the generated state; returns how many files were written and removed.


[← detail-1.md](detail-1.md)
