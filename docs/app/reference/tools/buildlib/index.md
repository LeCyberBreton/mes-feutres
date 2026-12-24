# tools / buildlib

[Reference](../../index.md) › [tools](../index.md) › [buildlib](index.md)

The build of Mes feutres: reads the sources (src/), assembles the single-file page and writes dist/ (standalone, public).

## Sub-folders

- [`sources/`](sources/index.md) — Reads the sources of the application: JavaScript, CSS, catalogue and English dictionary. *(6 files, 20 items)*
- [`page/`](page/index.md) — Assembling the page: templates, head tags, manifest and service worker. *(7 files, 17 items)*
- [`outputs/`](outputs/index.md) — The two outputs of the build: standalone folder with its zip, public site. *(3 files, 5 items)*

## Files

- `config.py` — Constants of the build: folders, public addresses, titles and descriptions of the public page.
- [`tree.py`](detail-1.md) — Reading a folder tree through its index.json files (the order of the files is the order of the build).
- [`main.py`](detail-1.md) — Entry point of the build: loads the sources once, then writes the outputs.

[detail-1.md →](detail-1.md)
