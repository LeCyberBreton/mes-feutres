# tools / buildlib / sources

[Reference](../../../index.md) › [tools](../../index.md) › [buildlib](../index.md) › [sources](index.md)

Reads the sources of the application: JavaScript, CSS, catalogue and English dictionary.

## Files

- [`compact.py`](detail-1.md) — Lighter JavaScript: the indentation and the trailing spaces of the lines of code are removed, and so are the line ends that follow { ; or a comma (they never mean anything there; the others stay). Nothing inside a string, a template, a regular expression or a comment is touched.
- [`trim.py`](detail-1.md) — Lighter JavaScript: the block comments written after code on a line are removed (build markers stay).
- [`js.py`](detail-1.md) — The JavaScript sources: one text, comments removed (whole lines, and the block comments after code) and lines unindented, in the order of src/js/index.json.
- [`css.py`](detail-1.md) — The style sheet: all the CSS files in the order of src/css/index.json, comments and needless line ends removed.
- [`data.py`](detail-1.md) — The data sources: the product catalogue (one folder per product) and the English dictionary (themed files).
- [`parts.py`](detail-1.md) — All the sources of one build, loaded once: version, style sheet, catalogue and JavaScript (with the English dictionary, or without it and the English guide for the public site, which serves both as a file: js_lean and en_file).

[detail-1.md →](detail-1.md)
