# tools

[Reference](../index.md) › [tools](index.md)

### `check_i18n.py`

Static consistency checks of the FR -> EN dictionary (python3 tools/check_i18n.py).

- **`unescape(s)`** — Removes the backslashes of a JavaScript string literal.
- **`used_keys()`** — {French sentence: [files]} for every T('...') call of the JavaScript sources (comments excluded).
- **`dynamic_keys()`** — Texts looked up without a literal T('...') call: catalogue names, tags and sources, the page title, a few messages.
- **`problems(en, used, dyn)`** — List of error messages: missing, unused, empty or placeholder-mismatching entries.
- **`main()`** — Prints the problems (exit code 1) or a one-line summary.

### `prune_en.py`

Removes the dictionary entries no code uses any more, after a text was reworded (python3 tools/prune_en.py).

- **`prune()`** — Rewrites each file of src/data/i18n/en/ without its unused entries; returns the removed keys.
- **`main()`** — Prunes, then reports any other problem of the dictionary (exit code 1).

### `make_docs.py`

Writes the reference of the Documentation folder from the comments of the sources.

- **`main(argv)`** — Generates (or, with --check, only compares) the reference; returns the exit code.


[← index.md](index.md)
