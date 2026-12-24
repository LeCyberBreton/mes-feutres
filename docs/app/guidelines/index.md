# Guidelines

[Documentation](../index.md)

The rules for future development. Most of them are checked by tests, so a change that breaks one fails `python3 tests/run.py`. Read the page of the area you are touching, and read [new feature](new-feature.md) before adding something.

## The rules at a glance

| Rule | Checked by | Page |
|---|---|---|
| At most 100 lines per file (`src`, `tools`, `tests`, `Documentation`, `build.py`) | `test_size` | [Code structure](code-structure.md) |
| Every folder has an `index.json` (`about`, `order`) that lists exactly its content | `test_indexes`, `test_headers` | [Code structure](code-structure.md) |
| Every file starts with the licence lines and says what it is for | `test_headers` | [Code structure](code-structure.md) |
| Every Python module, class and function is documented | `test_python_doc` | [Code structure](code-structure.md) |
| Every JavaScript function, constant and handler is documented, parameters included | `test_jsdoc` | [JavaScript](javascript.md) |
| Top-level names are unique; handler names are unique per registry | `test_jsdoc` | [JavaScript](javascript.md) |
| No inline CSS: no `style` attribute, no `element.style` | `test_no_inline_css` | [CSS](css.md) |
| Every French sentence has its English text, nothing is left over | `test_i18n` | [Translations](i18n.md) |
| Behaviour of the functions and of the whole app | unit and end-to-end tests | [Tests](tests.md) |
| The reference pages are up to date, links work, pages stay short | `test_documentation`, `test_size` | [Documentation](documentation.md) |
| No personal data, no secret, no third-party app name in the repository | `test_repo_hygiene` | [Privacy and release](privacy-and-release.md) |
| The version is the same in the code and in both changelogs | `test_repo_hygiene` | [Privacy and release](privacy-and-release.md) |
| The build is reproducible and its public page is complete and clean | `test_build` | [Privacy and release](privacy-and-release.md) |
| The icons keep the colours of the interface and their safe zone | `test_icons` | [Privacy and release](privacy-and-release.md) |

## The principles behind the rules

- **Small files, one job.** A reader opens a file and understands it at once; a file that grows is split by theme.
- **Names say what things are; comments say why**, and the top of each file says what it is for.
- **Data flows one way**: a handler calls `change(patch)`, the state changes, the screens redraw from it.
- **The data belongs to the person**: it stays on their device, and the public build holds none of it.
- **What can be checked is checked.** A rule without a test is a wish: when you add a rule, add its test.

## Before you push

```text
python3 tests/run.py          unit and structure tests (seconds)
python3 tests/run.py all      adds the end-to-end tests (Chromium)
python3 tools/make_docs.py    after changing a comment, a file or a folder
```

## Pages

[Code structure](code-structure.md) · [JavaScript](javascript.md) · [CSS](css.md) · [Translations](i18n.md) · [Tests](tests.md) · [Documentation](documentation.md) · [Privacy and release](privacy-and-release.md) · [New feature](new-feature.md)
