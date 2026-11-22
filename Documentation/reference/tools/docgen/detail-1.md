# tools / docgen

[Reference](../../index.md) › [tools](../index.md) › [docgen](index.md)

### `jsparse.py`

Reads one JavaScript source file: its @file description and its documented top-level declarations.

- **`split_params(text)`** — Names of the parameters in 'a, b = 1, ...rest' (defaults and destructuring are reduced to a name).
- **`doc_text(block)`** — The lines of a JSDoc block without the comment decoration.
- **`read_doc(lines, i)`** — JSDoc block starting at line i: (text lines, index of its last line); None when line i does not start one.
- **`summary(doc)`** — The description of a JSDoc: its lines before the first @tag, joined.
- **`tags(doc, name)`** — The lines of a JSDoc that start with @name.
- **`param_names(doc)`** — Names documented by the @param lines of a JSDoc (sub-properties such as opt.max are left out).

### `jsfile.py`

Parses a JavaScript source file into its description and its top-level declarations (with their JSDoc, when there is one).

- **`function_item(m, line, doc)`** — An item for a function declaration or an arrow function stored in a constant.
- **`handler_items(lines, i, target)`** — The members of Object.assign(ACT|IN, {...}) that start at line i: one item per handler, with its one-line JSDoc.
- **`parse(text)`** — {'about': the @file description, 'items': [...]}; an item is {kind, name, params, doc, line}, doc being None when undocumented.

### `jstypes.py`

Reads the @typedef blocks of a JavaScript file: the shapes of the data the functions exchange.

- **`typedef_items(text)`** — One item of kind 'type' per @typedef block (name, description, @property lines in 'doc').

### `cssfile.py`

Reads a CSS file: its @file description and how many rules it holds.

- **`parse_css(text)`** — {'about': the @file description, 'items': []}; the rules themselves are not listed (the file name and its comment say what they style).

### `pyfile.py`

Parses a Python source file with the ast module: its description and its documented classes and functions.

- **`first_lines(doc)`** — The first paragraph of a docstring as a list of stripped lines (empty when there is no docstring).
- **`params(node)`** — The parameter names of a function node, without self and cls.
- **`collect(body, prefix)`** — Items for the classes and functions of a list of statements; methods are named Class.method.
- **`parse_py(text)`** — {'about': the module docstring (first paragraph), 'items': [...]} in the same shape as the JavaScript parser.

### `testfile.py`

Reads a test file: the description of the file and the sentence of every test.

- **`parse_js_test(text)`** — {'about': the @file description, 'items': one 'test' item per test('...') of a node:test file}.
- **`parse_py_test(text)`** — The same for a unittest file: every test_ method, with its docstring as the sentence.

### `source.py`

Walks a folder of the repository through its index.json files and parses every file into {about, items}.

- **`parser_for(path)`** — The parser that suits a file, or None for files that are not code (JSON data, HTML templates, images).
- **`read_file(path)`** — {'name', 'about', 'items'} of one file; a file without a parser has an empty description.
- **`read_folder(path)`** — {'name', 'about', 'files': [...], 'dirs': [...]} for a folder, in the order of its index.json (without it: alphabetical).
- **`count(node)`** — (files, items) in a folder and everything below it.

### `docs.py`

Turns the parsed items of a source file into lines of Markdown: a signature, a description, one line per parameter.

- **`split_type(text)`** — (the {type} at the start of the text, the rest); the braces of a type may nest.
- **`tag_entries(doc, name)`** — [(type, word, description)] of the @name lines of a JSDoc; the lines that follow a tag continue it.
- **`returns(doc)`** — The type of the @returns line of a JSDoc ('' when there is none).
- **`signature(it)`** — The title of an item: name(params) for a function, ACT.name(params) for a handler, name for a constant, the sentence for a test.
- **`item_lines(it)`** — The Markdown lines of one item: its signature with the return type, its description, its parameters.

### `paginate.py`

Cuts a list of Markdown blocks into pages of at most PAGE_LINES lines, without ever splitting a block.

- **`atom(lines, file, head)`** — A block of lines that stays together; `file` names the source file it belongs to, `head` marks the heading of that file.
- **`pack(atoms, capacity)`** — Fills pages in order; a file that goes on over a page break starts the next page with « (continued) ».

### `pages.py`

Writes the pages of one folder of the reference: an overview (what the folder is for, its sub-folders and files) and the details of its files.

- **`link(src_dir, dst)`** — Relative Markdown link target from a folder of the reference to another path of the reference.
- **`crumbs(parts, page_dir)`** — The breadcrumb of a page: Reference › section › folders, each linking to its index.
- **`overview_atoms(node, parts, detail_of)`** — The blocks of the overview: what the folder is for, then its sub-folders, then its files (each pointing to the page of its details).
- **`detail_atoms(node)`** — The blocks of the details: for each file with something to say, its heading and one block per item.
- **`page_text(parts, page_dir, lines, nav)`** — A whole page: title, breadcrumb, the lines, and the links to the previous and next pages.
- **`folder_pages(node, parts)`** — {path in Documentation/: text} for a folder of the reference (the caller recurses into the sub-folders).

### `reference.py`

Builds every page of Documentation/reference/ from the sources.

- **`walk(node, parts)`** — Pages of a folder and of everything below it.
- **`root_page(rows)`** — The first page of the reference: the sections, with what each holds.
- **`build()`** — {path relative to Documentation/: text} for the whole reference.


[← index.md](index.md) · [detail-2.md →](detail-2.md)
