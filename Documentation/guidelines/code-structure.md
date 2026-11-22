# Code structure

[Documentation](../index.md) › [Guidelines](index.md)

How files and folders are organised. Checked by `test_size`, `test_indexes`, `test_headers` and `test_python_doc`.

## One theme per folder, one job per file

- A folder is named after a **theme** (`detect`, `projects`, `exporters`), not after a kind of file. Sub-folders split a theme further (`detect/image`, `detect/shapes`, `detect/result`).
- A file does one job and is named after it (`bottombar.js`, `confidence.js`, `tokens-neon.css`): lowercase, words joined by hyphens.
- **At most 100 lines per file**, in `src/`, `tools/`, `tests/`, `Documentation/` and `build.py`. Only `README*`, `CHANGELOG*` and `LICENSE` are exempt. When a file grows, split it by theme or by step, keep the names of the functions, and update the index.
- Generated pages respect the same limit: the generator paginates.

## Every folder has an index

Each folder of `src/`, `tools/` and `tests/` has an `index.json`:

```json
{
  "about": "A sentence of at least four words that says what the folder is for.",
  "order": ["first.js", "second.js", "sub-folder/"]
}
```

- `order` lists **exactly** the files and sub-folders of the folder (a sub-folder ends with `/`); nothing missing, nothing extra, nothing twice. `__init__.py`, `__pycache__` and `index.json` itself are not listed.
- In `src/js/` and `src/css/` the order is the order of the **build**: it decides which top-level statement runs first and which rule wins in the cascade. In `tests/` and `tools/` it is the reading order.
- Adding a file means adding its name to the `order` list, at the right place.
- Adding a folder means creating its `index.json` and listing the folder (with `/`) in its parent's.

## Every file says what it is for

| Kind | The first lines |
|---|---|
| `.js` and `.css` | the two licence comments, then `/** @file One sentence about the file. */` (at least a real sentence) |
| `.py` | `# SPDX-License-Identifier: AGPL-3.0-only`, `# Copyright (C) 2026 LeCyberBreton — <repo url>`, then the module docstring on line 3 |
| `index.json` | `about` |

Copy the lines from a neighbouring file; the exact text is in `tests/structure/test_headers.py`.

Python modules, classes and functions all have a docstring (checked by `test_python_doc`). A class or function without one fails the test.

## Where things go

| You write | It goes in |
|---|---|
| logic on colours or pixels | `src/js/color/`, `src/js/detect/` (no page, no storage) |
| the state, saving, backup | `src/js/data/` |
| something drawn on screen | `src/js/ui/<screen>/`, with its handlers in `ui/actions/` |
| a feature with its own screens | its own folder next to `projects/` and `tour/`, listed in `src/js/index.json` |
| a rule of style | `src/css/<part of the app>/` |
| a catalogue entry | `src/data/catalog/<product>/` |
| an English sentence | `src/data/i18n/en/<theme>.json` |
| a build step | `tools/buildlib/` |

## Names

- Prefix the functions of a feature with a short tag, because all names share one scope: `det…` (photo reader), `pj…` (projects), `dyn…` (run-time CSS), `mg…` (merge), `tour…`.
- Constants of data are `UPPER_CASE` (`PJ_MODE`, `PJ_CLOSE`); everything else is `camelCase`.
- A function is named by what it does (`pjRows`, `detKeepSwatches`), a predicate by what it asks (`pjCanRead`, `isHex`).

## Next

[JavaScript](javascript.md) · [CSS](css.md)
