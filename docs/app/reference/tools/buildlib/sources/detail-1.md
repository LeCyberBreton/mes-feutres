# tools / buildlib / sources

[Reference](../../../index.md) › [tools](../../index.md) › [buildlib](../index.md) › [sources](index.md)

### `compact.py`

Lighter JavaScript: the indentation and the trailing spaces of the lines of code are removed, and so are the line ends that follow { ; or a comma (they never mean anything there; the others stay). Nothing inside a string, a template, a regular expression or a comment is touched.

- **`_regex_ok(prev, word)`** — Whether a slash opens a regular expression (rather than a division) after this token.
- **`kept_newlines(js, blocks, notes)`** — The positions of the line ends that must stay as they are: inside a template, or inside a block comment. A list given as `blocks` receives the (start, end) of each block comment of the code, and a set given as `notes` the line ends that close a // comment.
- **`compact(js)`** — The JavaScript with the indentation and the trailing spaces of its lines of code removed, and joined after { ; and commas, except before a closing brace (the page looks for the end of its own functions there) or a comment.

### `trim.py`

Lighter JavaScript: the block comments written after code on a line are removed (build markers stay).

- **`drop_inline_comments(js)`** — The JavaScript without the one-line block comments that follow code. Strings, templates and regular expressions are not touched; a comment which starts its line, or runs over several lines, stays; no line is added or removed.

### `js.py`

The JavaScript sources: one text, comments removed (whole lines, and the block comments after code) and lines unindented, in the order of src/js/index.json.

- **`strip_comments(text)`** — Removes licence lines, JSDoc blocks, whole-line comments and blank lines.
- **`bundle(keep)`** — The JavaScript of the application as one text (keep: which files, by their path below src/js/; all of them by default).
- **`english_help(path)`** — Whether a file of src/js/ belongs to the English guide.
- **`french_help(path)`** — Whether a file of src/js/ belongs to the French guide.
- **`tour_steps(path)`** — Whether a file of src/js/ belongs to the steps of the guided tours.
- **`face_code(path)`** — Whether a file of src/js/ belongs to the « Visages » mode.
- **`film_code(path)`** — Whether a file of src/js/ belongs to the video of a page.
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

All the sources of one build, loaded once: version, style sheet, catalogue and JavaScript (with the English dictionary, or without it and the English guide for the public site, which serves both as a file: js_lean and en_file).

- **`load()`** — The parts of the page: {'version', 'css', 'cat' (JSON text), 'js', 'js_lean', 'en_file' (the text of en.js), 'en_url', 'fr_file' (the text of guide-fr.js), 'fr_url', 'tour_file' (the text of visite.js), 'tour_url', 'face_file' (the text of visages.js), 'film_file' (the text of video.js)}.
- **`nets(code)`** — The code with the two networks of the « Visages » mode in their slot.
- **`french_file()`** — The text of guide-fr.js: the French guide (window.__HELP_FR), code of the page that gets legendHTML() from it (the first argument is there for the pages of older versions); the public page loads it when the guide opens, and its service worker keeps it for offline use.
- **`tours_file()`** — The text of visite.js: the steps of the guided tours (window.__TOUR), code of the page that gets from it the names it uses; the public page loads it when a tour starts, and its service worker keeps it for offline use.
- **`video_file()`** — The text of video.js: the video of a page (window.__FILM), code of the page that gets from it the names it uses; the public page loads it when a video is asked for.
- **`english_file(dictionary)`** — The text of en.js: the dictionary (window.__EN) and the English guide (window.__HELP_EN), which is code of the page: the page hands it legendHTML() (the first argument is there for the pages of older versions).
- **`english_url(text)`** — The address of en.js, with a fingerprint of its text: a changed one is fetched anew, and the page loads the same address at start-up and when the person switches to English.
- **`seed()`** — The private sample data as JSON text, or None when the file is absent (public checkouts never have it).


[← index.md](index.md)
