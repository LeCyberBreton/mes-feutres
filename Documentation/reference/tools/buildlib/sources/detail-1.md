# tools / buildlib / sources

[Reference](../../../index.md) › [tools](../../index.md) › [buildlib](../index.md) › [sources](index.md)

### `js.py`

The JavaScript sources: one text, comments removed, in the order of src/js/index.json.

- **`strip_comments(text)`** — Removes licence lines, JSDoc blocks, whole-line comments and blank lines (build markers //#... stay).
- **`bundle()`** — All the JavaScript of the application as one text.
- **`version(js)`** — The version number written in the code (APP_VER).

### `css.py`

The style sheet: all the CSS files in the order of src/css/index.json, comments removed.

- **`bundle()`** — All the CSS of the application as one text (the order of the files is the order of the cascade).

### `data.py`

The data sources: the product catalogue (one folder per product) and the English dictionary (themed files).

- **`catalog()`** — The catalogue as the compact JSON text embedded in the page: {"v":1,"products":[{..., "sets":[...]}]}.
- **`english()`** — The French -> English dictionary, merged from src/data/i18n/en/ (a key in two files is an error).

### `parts.py`

All the sources of one build, loaded once: version, style sheet, catalogue and JavaScript (with the English dictionary).

- **`load()`** — The parts of the page: {'version', 'css', 'cat' (JSON text), 'js'}.
- **`seed()`** — The private sample data as JSON text, or None when the file is absent (public checkouts never have it).


[← index.md](index.md)
