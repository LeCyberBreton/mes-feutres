# tests

[Reference](../index.md) › [tests](index.md)

Tests of the application: unit tests, structure tests (rules of the code base) and end-to-end tests in a real browser.

## Sub-folders

- [`unit/`](unit/index.md) — Unit tests (node:test): the application files are loaded in Node and single functions are called. No browser needed. *(93 files, 480 items)*
- [`structure/`](structure/index.md) — Structure tests (Python unittest): they check the rules of the code base, not the behaviour of the application. *(16 files, 50 items)*
- [`e2e/`](e2e/index.md) — End-to-end tests: the public site is built, served on a local port and driven in Chromium (Playwright). They are skipped when Playwright or Chromium is missing. *(46 files, 155 items)*

## Files

- [`run.py`](detail-1.md) — Runs the tests of Mes feutres.

Data files: `package.json`

[detail-1.md →](detail-1.md)
