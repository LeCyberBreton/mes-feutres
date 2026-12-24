# tools / docgen

[Reference](../../index.md) › [tools](../index.md) › [docgen](index.md)

### `writer.py`

Writes the generated pages into docs/app/reference/, removes the pages that are no longer generated, or only checks that they are up to date.

- **`existing()`** — Paths (relative to docs/app/) of the Markdown files that are in docs/app/reference/.
- **`read(path)`** — Text of a page of docs/app/ (path relative to it).
- **`differences(pages)`** — What differs between the generated pages and the disk: 'missing', 'changed' or 'stale' + the path.
- **`write(pages)`** — Brings docs/app/reference/ to the generated state; returns how many files were written and removed.


[← detail-1.md](detail-1.md)
