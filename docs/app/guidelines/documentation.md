# Documentation

[Documentation](../index.md) › [Guidelines](index.md)

How this folder is organised and kept true. Checked by `test_documentation` and `test_size`.

## Two kinds of pages

| Folder | Written | Content |
|---|---|---|
| `architecture/`, `guidelines/`, `index.md` | by hand | how the pieces fit, and the rules |
| `reference/` | by `python3 tools/make_docs.py` | every file and every function, from the comments of the sources |

**Never edit `reference/` by hand.** Change the comment in the source (the `@file` line of a file, the JSDoc of a function, the `about` of an `index.json`), then run the generator. A test fails when the pages on disk differ from what the sources produce.

## What the reference contains

The generator (`tools/make_docs.py`, with the modules of `tools/docgen/`) walks the folders through their `index.json` files and writes, for each folder of `src/js`, `src/css`, `src/data`, `src/html`, `tools` and `tests`:

- an **overview** page (`index.md`): what the folder is for, its sub-folders and its files, each with its one-sentence description;
- one or more **detail** pages (`detail-N.md`): for each file, its description and every function, constant, handler or type with its parameters (`@param`), its result (`@returns`) and its description;
- breadcrumbs and previous / next links.

A page never has more than 100 lines: long lists are cut into `index-2.md`, `detail-2.md`… without ever splitting an entry. The root `reference/index.md` gives the counts per section.

| Module of `tools/docgen/` | Role |
|---|---|
| `jsparse.py`, `jsfile.py`, `jstypes.py` | read a JavaScript file: description, declarations, typedefs |
| `cssfile.py`, `pyfile.py`, `testfile.py` | read a CSS, a Python or a test file |
| `source.py` | walks a folder through its indexes |
| `docs.py`, `pages.py`, `paginate.py` | write the Markdown, one folder at a time, in pages of at most 100 lines |
| `reference.py`, `writer.py` | build every page; write, remove or compare with the disk |

`python3 tools/make_docs.py --check` writes nothing and exits with 1 when the pages are out of date.

## Writing a hand-written page

- In English. One subject per page, at most 100 lines.
- Start with the title, a breadcrumb (`[Documentation](../index.md) › [Architecture](index.md)`) and one sentence that says what the page answers.
- Use a table for look-ups (a name and what it is), a short list for rules, a code block for a shape or an example. Name the real functions and files, in backticks, so a reader can search for them.
- Link with **relative** paths. The test follows every link; a broken link fails.
- Link to the reference instead of copying signatures: the reference is always up to date, a copy is not.
- Say why a rule exists when it is not obvious.
- Keep the page true: **a change of behaviour includes the change of the page**, in the same commit.

## When to update what

| You changed | Update |
|---|---|
| a comment, a file, a folder, an `index.json` | run `python3 tools/make_docs.py` |
| how something works | the page of `architecture/` that describes it |
| a rule or a test | the page of `guidelines/` and the table in its `index.md` |
| the user-visible behaviour | the user guide (`ui/help/text-*`), `README.md`, `README.en.md` and both changelogs |

## The README and the changelogs

`README.md` (French, the one the repository page shows: most users are French) and `README.en.md` (English) are for visitors: what the app is, how to use it, how to build it, and a link to this folder. `CHANGELOG.md` and `CHANGELOG.fr.md` list the changes by version, newest first; the first entry has the version of `APP_VER` (a test compares them).

## Next

[Privacy and release](privacy-and-release.md) · [Reference](../reference/index.md)
