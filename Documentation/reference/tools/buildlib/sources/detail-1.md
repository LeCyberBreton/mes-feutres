# tools / buildlib / sources

[Reference](../../../index.md) › [tools](../../index.md) › [buildlib](../index.md) › [sources](index.md)

### `compact.py`

Lighter JavaScript: the indentation and the trailing spaces of the lines of code are removed. Lines are never joined (so the rules about line ends keep their meaning) and nothing inside a string, a template, a regular expression or a comment is touched.

- **`_regex_ok(prev, word)`** — Whether a slash opens a regular expression (rather than a division) after this token.
- **`kept_newlines(js, blocks)`** — The positions of the line ends that must stay as they are: inside a template, or inside a block comment. A list given as `blocks` receives the (start, end) of each block comment of the code.
- **`compact(js)`** — The JavaScript with the indentation and the trailing spaces of its lines of code removed.

### `trim.py`

Lighter JavaScript: the block comments written after code on a line are removed (build markers stay).

- **`drop_inline_comments(js)`** — The JavaScript without the one-line block comments that follow code. Strings, templates and regular expressions are not touched; a comment which starts its line, or runs over several lines, stays; no line is added or removed.

### `js.py`

The JavaScript sources: one text, comments removed (whole lines, and the block comments after code) and lines unindented, in the order of src/js/index.json.

- **`strip_comments(text)`** — Removes licence lines, JSDoc blocks, whole-line comments and blank lines (build markers //#... stay).
- **`bundle()`** — All the JavaScript of the application as one text.
- **`version(js)`** — The version number written in the code (APP_VER).

### `css.py`

The style sheet: all the CSS files in the order of src/css/index.json, comments and needless line ends removed.

- **`join_lines(css)`** — The style sheet without the line ends (and the indentation after them) that follow { } ; or a comma.
- **`bundle()`** — All the CSS of the application as one text (the order of the files is the order of the cascade).

### `data.py`

The data sources: the product catalogue (one folder per product) and the English dictionary (themed files).

- **`catalog()`** — The catalogue as the compact JSON text embedded in the page: {"v":1,"products":[{..., "sets":[...]}]}.
- **`english()`** — The French -> English dictionary, merged from src/data/i18n/en/ (a key in two files is an error).

### `parts.py`

All the sources of one build, loaded once: version, style sheet, catalogue and JavaScript (with the English dictionary, or without it for the public site, which serves it as a file: js_lean and en).

- **`load()`** — The parts of the page: {'version', 'css', 'cat' (JSON text), 'js', 'js_lean', 'en' (the dictionary), 'en_url'}.
- **`english_url(dictionary)`** — The address of en.js, with a fingerprint of the dictionary: a changed one is fetched anew, and the page loads the same address at start-up and when the person switches to English.
- **`seed()`** — The private sample data as JSON text, or None when the file is absent (public checkouts never have it).


[← index.md](index.md)
