# tools

[Reference](../index.md) › [tools](index.md)

Maintenance tools: the build modules, the icon, image and screenshot generators, the documentation generator, the bench of the photo reader and the translation checks.

## Sub-folders

- [`buildlib/`](buildlib/index.md) — The build of Mes feutres: reads the sources (src/), assembles the single-file page and writes dist/ (standalone, public). *(19 files, 48 items)*
- [`artwork/`](artwork/index.md) — Generators of the artwork: the app icons (SVG, then PNG sizes), the link-preview image (1200x630), the line-art backdrops and the screenshots of docs/img. Run them through tools/make_icons.py, tools/make_preview.py, tools/make_backdrop.py (the line-art backdrops of the themes) and tools/make_screens.py. *(14 files, 55 items)*
- [`docgen/`](docgen/index.md) — The documentation generator: reads the sources and writes the reference pages of the docs/app folder. *(12 files, 41 items)*
- [`bench/`](bench/index.md) — The bench: the photo reader tried on charts photographed in many conditions (simulated), with the right answer known, to measure how well it reads and to catch regressions. *(20 files, 82 items)*
- [`faces/`](faces/index.md) — Preparation of the two neural networks of the « Visages » mode (run by hand, when a model changes). *(2 files, 6 items)*

## Files

- `build.py (root of the repository)` — Builds "Mes feutres" from the sources in src/ (the modules of the build are in tools/buildlib/).
- [`check_i18n.py`](detail-1.md) — Static consistency checks of the FR -> EN dictionary (python3 tools/check_i18n.py).
- [`prune_en.py`](detail-1.md) — Removes the dictionary entries no code uses any more, after a text was reworded (python3 tools/prune_en.py).
- `make_icons.py` — Draws the app icons: assets/icon.svg and the PNG sizes (python3 tools/make_icons.py).
- `make_backdrop.py` — Draws the line-art backdrops of the themes: src/css/theme/backdrop.css (python3 tools/make_backdrop.py).
- `make_screens.py` — Shoots the screenshots of docs/img with invented data (python3 tools/make_screens.py [fr|en] [home set marker find cart project a4 warp solution]); needs Playwright, Chromium and Pillow.
- `make_preview.py` — Draws the link-preview image: assets/preview.png, 1200x630 (python3 tools/make_preview.py).
- [`make_docs.py`](detail-1.md) — Writes the reference of the docs/app folder from the comments of the sources.

Data files: `package.json`

[detail-1.md →](detail-1.md)
