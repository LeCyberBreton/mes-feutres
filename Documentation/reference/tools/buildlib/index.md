# tools / buildlib

[Reference](../../index.md) › [tools](../index.md) › [buildlib](index.md)

The build of Mes feutres: reads the sources (src/), assembles the single-file page and writes dist/ (artifact, standalone, public).

## Sub-folders

- [`sources/`](sources/index.md) — Reads the sources of the application: JavaScript, CSS, catalogue and English dictionary. *(5 files, 12 items)*
- [`page/`](page/index.md) — Assembling the page: templates, build markers, head tags, manifest and service worker. *(7 files, 16 items)*
- [`outputs/`](outputs/index.md) — The three outputs of the build: Claude artifact, standalone folder with its zip, public site. *(4 files, 6 items)*

## Files

- `config.py` — Constants of the build: folders, public addresses, titles and descriptions of the public page.
- [`tree.py`](detail-1.md) — Reading a folder tree through its index.json files (the order of the files is the order of the build).
- [`main.py`](detail-1.md) — Entry point of the build: loads the sources once, then writes the outputs.

[detail-1.md →](detail-1.md)
