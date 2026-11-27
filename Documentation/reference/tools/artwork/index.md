# tools / artwork

[Reference](../../index.md) › [tools](../index.md) › [artwork](index.md)

Generators of the artwork: the app icons (SVG, then PNG sizes), the link-preview image (1200x630), the line-art backdrops and the screenshots of docs/img. Run them through tools/make_icons.py, tools/make_preview.py, tools/make_backdrop.py (the line-art backdrops of the themes) and tools/make_screens.py.

## Files

- [`palette.py`](detail-1.md) — Colours and fonts shared by the artwork generators (the colours of the interface, "Néon" theme).
- [`icon_svg.py`](detail-1.md) — The icon as SVG text: a grid of glowing dots in the colours of the interface, on black, and a felt-tip drawing pen whose nib touches the middle dot.
- [`raster.py`](detail-1.md) — From the SVG to the PNG files of the icons (rendered with Chromium, reduced with Pillow).
- [`backdrop.py`](detail-1.md) — The line-art backdrops of the home screen (adult colouring-book look): a mandala for Néon, botanical fronds for Clair.
- [`preview_colours.py`](detail-1.md) — Preview image: the rows of colour dots, picked from the app's own catalogue (vivid colours only: dark ones vanish on black).
- [`preview_dots.py`](detail-1.md) — Preview image: the glowing colour dots with their numbers and a few "in stock" count badges.
- [`preview_text.py`](detail-1.md) — Preview image: title with a pink glow, captions, and the app icon at the left of the title.
- [`preview.py`](detail-1.md) — Preview image: the whole picture (1200x630), written to assets/preview.png.
- [`screens_data.py`](detail-1.md) — The invented notebooks of the screenshots: a large collection (home, sets, marker, search, pages) and a small shopping list. Nothing here is real data.
- [`screens_page.py`](detail-1.md) — What every screenshot needs: the public site built and served on a local port, a phone-sized page that starts with a given notebook, and the PNG written with 256 colours.
- [`screens_flows.py`](detail-1.md) — The simple screens of the screenshots (no calculation): what to click, then the picture. Selectors are attributes (data-act, data-r…), never a text, so the same code shoots both languages.
- [`screens_a4.py`](detail-2.md) — The screens that need the photo reader: a project made from a scanned palette, then the A4 page made from a photo and its solution.
- [`screens_warp.py`](detail-2.md) — The screen of the straightening in « A4 portrait »: the photo of the README examples, the zone with the proportions of an A4 sheet.
- [`screens.py`](detail-2.md) — The screenshots of docs/img (README, install screen of the public site): the site is built, served, and every screen is shot in each language with invented data.

[detail-1.md →](detail-1.md)
