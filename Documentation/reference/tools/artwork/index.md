# tools / artwork

[Reference](../../index.md) › [tools](../index.md) › [artwork](index.md)

Generators of the artwork: the app icons (SVG, then PNG sizes), the link-preview image (1200x630) and the line-art backdrops. Run them through tools/make_icons.py, tools/make_preview.py and tools/make_backdrop.py (the line-art backdrops of the themes).

## Files

- [`palette.py`](detail-1.md) — Colours and fonts shared by the artwork generators (the colours of the interface, "Néon" theme).
- [`icon_svg.py`](detail-1.md) — The icon as SVG text: a grid of glowing dots in the colours of the interface, on black, and a felt-tip drawing pen whose nib touches the middle dot.
- [`raster.py`](detail-1.md) — From the SVG to the PNG files of the icons (rendered with Chromium, reduced with Pillow).
- [`backdrop.py`](detail-1.md) — The line-art backdrops of the home screen (adult colouring-book look): a mandala for Néon, botanical fronds for Clair.
- [`preview_colours.py`](detail-1.md) — Preview image: the rows of colour dots, picked from the app's own catalogue (vivid colours only: dark ones vanish on black).
- [`preview_dots.py`](detail-1.md) — Preview image: the glowing colour dots with their numbers and a few "in stock" count badges.
- [`preview_text.py`](detail-1.md) — Preview image: title with a pink glow, captions, and the app icon at the left of the title.
- [`preview.py`](detail-1.md) — Preview image: the whole picture (1200x630), written to assets/preview.png.

[detail-1.md →](detail-1.md)
