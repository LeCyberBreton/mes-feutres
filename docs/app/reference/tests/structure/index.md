# tests / structure

[Reference](../../index.md) › [tests](../index.md) › [structure](index.md)

Structure tests (Python unittest): they check the rules of the code base, not the behaviour of the application.

## Files

- [`helpers.py`](detail-1.md) — Shared by the structure tests: paths and a walk over the files of the repository.
- [`test_size.py`](detail-1.md) — Rule: no source, tool, test or documentation file is longer than 100 lines.
- [`test_headers.py`](detail-1.md) — Rule: every JavaScript, CSS and Python file starts with the licence lines and says what the file is for.
- [`test_indexes.py`](detail-1.md) — Rule: every folder is described by an index.json that lists exactly the files and folders it contains.
- [`test_jsdoc.py`](detail-1.md) — Rule: every JavaScript function, constant and handler is documented (JSDoc), parameters included.
- [`test_python_doc.py`](detail-1.md) — Rule: every Python module, class and function of the tools and tests has a docstring.
- [`test_no_inline_css.py`](detail-1.md) — Rule: no inline CSS. Styling lives in src/css; the only styling decided at run time goes through src/js/ui/css.
- [`test_repo_hygiene.py`](detail-1.md) — Rule: the repository holds no personal data, no private file and no mention of the third-party app the first colours came from.
- [`test_i18n.py`](detail-1.md) — Rule: every French sentence shown by the application has its English text, and nothing is left over.
- [`test_build.py`](detail-1.md) — Rule: the build is reproducible and its public page is complete, clean and valid.
- [`test_lean_page.py`](detail-1.md) — Rule: the page is kept light: lines of code are unindented without touching strings, templates, regular expressions or comments, and the public site serves the English dictionary as a file.
- [`test_trim.py`](detail-1.md) — Rule: the page loses the block comments after code and the needless line ends of the styles, and nothing else.
- [`test_images.py`](detail-2.md) — Rule: the pictures of docs/img weigh on every clone of the repository for good, so only those that are used are kept, and they stay light.
- [`test_icons.py`](detail-2.md) — Rule: the icons have the sizes the manifest announces, wear the colours of the interface and, for the maskable one, keep their art in the safe zone.
- [`test_documentation.py`](detail-2.md) — Rule: the docs/app folder is complete, up to date, short per page and free of broken links.
- [`test_security_headers.py`](detail-2.md) — Rule: the public site sends strict security headers, and they allow exactly the scripts and the style of its page.

[detail-1.md →](detail-1.md)
