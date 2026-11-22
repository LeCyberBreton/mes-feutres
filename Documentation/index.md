# Mes feutres — Documentation

Mes feutres is a free notebook for coloring markers, in French and English: stock per marker, shopping list, colours, notes, and a photo reader that finds the markers you own for a printed colour chart. It is one web page: no server, no account, the data stays on the device.

> **En bref.** Cette documentation explique comment l’application est construite et quelles règles suivre pour la faire évoluer. Commence par la [vue d’ensemble](architecture/overview.md), lis les [règles](guidelines/index.md) avant de toucher au code, et utilise la [référence](reference/index.md) pour retrouver un fichier ou une fonction. Elle est rédigée en anglais.

## Where to start

| You want to… | Read |
|---|---|
| understand how the app is built | [Architecture](architecture/index.md) |
| change the code or add a feature | [Guidelines](guidelines/index.md), then the [checklist for a new feature](guidelines/new-feature.md) |
| find a file or a function | [Reference](reference/index.md) |
| run the tests or the build | [Tests](guidelines/tests.md) · [Build and offline use](architecture/build-and-pwa.md) |
| publish a version | [Privacy and release](guidelines/privacy-and-release.md) |

## What is in this folder

- [architecture/](architecture/index.md) — how the pieces fit together (written by hand).
- [guidelines/](guidelines/index.md) — the rules for future development; most of them are checked by tests (written by hand).
- [reference/](reference/index.md) — every file and every function, generated from the comments of the sources.

## Map of the repository

```text
src/js/         the application: JavaScript, in small files grouped by theme
src/css/        the style sheet, in small files grouped by theme
src/data/       the catalogue of markers and the English translations
src/html/       the templates of the page and of the files written next to it
tools/          the build, the icon generators, the documentation generator
tests/          unit tests (Node), structure tests and end-to-end tests (Python)
assets/         the icons and the link-preview image
docs/img/       the screenshots used by the README and by the public page
Documentation/  this folder
build.py        the build: python3 build.py writes dist/
```

## Commands

| Command | What it does |
|---|---|
| `python3 build.py` | builds the site into `dist/public/` |
| `python3 tests/run.py` | unit and structure tests (seconds, no browser) |
| `python3 tests/run.py bench` | the photo reader on simulated photographed charts, against its limits (about 30 s) |
| `python3 tests/run.py all` | adds the end-to-end tests (Playwright and Chromium) and the bench |
| `python3 tools/make_docs.py` | rewrites `reference/` after a comment changed |
| `python3 tools/make_icons.py` | redraws the app icons from `tools/artwork/` |

## Conventions of this folder

- A page has at most 100 lines and says in its first lines what it is for.
- `reference/` is generated: change the comment in the source, then run `make_docs.py`. A test fails when the pages are out of date.
- A test checks that the links between pages are not broken.
- The documentation is written in English; the application itself is French first, with its English translation.
