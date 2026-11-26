# tests / structure

[Reference](../../index.md) › [tests](../index.md) › [structure](index.md)

### `helpers.py`

Shared by the structure tests: paths and a walk over the files of the repository.

- **`walk(folders, exts)`** — Relative paths of the files with one of the extensions below the given folders (or the single files given).
- **`read(rel)`** — Text of a file of the repository, by relative path.
- **`line_count(rel)`** — Number of lines of a file (a last line without newline counts).

### `test_size.py`

Rule: no source, tool, test or documentation file is longer than 100 lines.

- Every file of src/, tools/, tests/, Documentation/ and build.py has at most 100 lines.

### `test_headers.py`

Rule: every JavaScript, CSS and Python file starts with the licence lines and says what the file is for.

- Two licence lines, then a /** @file ... */ block with a real sentence.
- Two licence comment lines, then a module docstring.
- The "about" of each index.json is a sentence of at least four words.

### `test_indexes.py`

Rule: every folder is described by an index.json that lists exactly the files and folders it contains.

- Nothing listed is missing; nothing present is unlisted.
- A file appears once in its index (otherwise it would be built twice).

### `test_jsdoc.py`

Rule: every JavaScript function, constant and handler is documented (JSDoc), parameters included.

- A JSDoc block with a sentence sits right above each function, constant and handler.
- Each parameter of a function has an @param line (properties such as opt.max are optional).
- All the files share one scope when built: a name must not be declared twice.
- ACT and IN are looked up by name: two handlers with the same name would silently replace each other.

### `test_python_doc.py`

Rule: every Python module, class and function of the tools and tests has a docstring.

- Empty package markers (__init__.py with only a docstring) are fine; everything else needs a docstring.

### `test_no_inline_css.py`

Rule: no inline CSS. Styling lives in src/css; the only styling decided at run time goes through src/js/ui/css.

- Only the files of src/js/ui/css/ may touch style sheets.
- No style= in the HTML templates, and no CSS file imports or inlines one.
- The helpers of ui/css exist: cc (colour class), dynPct, dynZ, dynSet.

### `test_repo_hygiene.py`

Rule: the repository holds no personal data, no private file and no mention of the third-party app the first colours came from.

- The sample data file is listed in .gitignore, together with the build output.
- When the folder is a git checkout, git does not know the private files.
- The app, its documentation and its tests stay neutral about where the first colours were read.
- No access token or private key was pasted by mistake.
- APP_VER, the first entry of CHANGELOG.md and of CHANGELOG.fr.md.

### `test_i18n.py`

Rule: every French sentence shown by the application has its English text, and nothing is left over.

- tools/check_i18n.py: nothing missing, nothing unused, placeholders {0} {1} the same in both languages.
- Files of the dictionary: objects of strings, no key in two files.

### `test_build.py`

Rule: the build is reproducible and its public page is complete, clean and valid.

- Same sources, same bytes (the service worker cache name comes from the page itself).
- Licence notice, language, no placeholder left, an empty notebook, no inline style attribute, a reasonable size.
- node --check accepts the script.
- Every file the manifest and the service worker name exists.

### `test_lean_page.py`

Rule: the page is kept light: lines of code are unindented without touching strings, templates, regular expressions or comments, and the public site serves the English dictionary as a file.

- Templates (with nested ${ } and templates), strings, regular expressions and block comments keep their lines as they are.
- The bundle is already compact (compacting it again changes nothing) and node --check accepts it.
- en.js holds the translations; the page loads it only when the language is English, and does not hold them; the service
- The loader in the head and detectLang() read the same key and apply the same rule.

### `test_images.py`

Rule: the pictures of docs/img weigh on every clone of the repository for good, so only those that are used are kept, and they stay light.

- A picture that no README and no manifest (the French screenshots) names is deleted: it would only weigh on the repository.

[← index.md](index.md) · [detail-2.md →](detail-2.md)
