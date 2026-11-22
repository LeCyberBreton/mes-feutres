# tools / buildlib

[Reference](../../index.md) › [tools](../index.md) › [buildlib](index.md)

### `tree.py`

Reading a folder tree through its index.json files (the order of the files is the order of the build).

- **`read(path)`** — Text of a file (UTF-8).
- **`write(path, text, mode)`** — Writes a text (UTF-8) or bytes (mode 'wb') to a file.
- **`ordered(root, folder, ext)`** — Paths of the files below root/folder, in the order of the index.json files (folders are entered in place).

### `main.py`

Entry point of the build: loads the sources once, then writes the outputs.

- **`run()`** — Writes dist/public/ always; dist/artifact/ and dist/standalone/ (+ zip) only next to the private seed_stock.json.


[← index.md](index.md)
