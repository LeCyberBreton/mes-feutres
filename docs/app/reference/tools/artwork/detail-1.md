# tools / artwork

[Reference](../../index.md) › [tools](../index.md) › [artwork](index.md)

### `palette.py`

Colours and fonts shared by the artwork generators (the colours of the interface, "Néon" theme).

- **`font_path(name)`** — Full path of a font file; stops with a clear message when the font is not installed.

### `icon_svg.py`

The icon as SVG text: a grid of glowing dots in the colours of the interface, on black, and a felt-tip drawing pen whose nib touches the middle dot.

- **`_defs()`** — Background (black with a faint violet haze) and the two glows.
- **`_dot(x, y, colour)`** — One dot: its glow, its disc, a lighter core and a small shine, like a lit cap.
- **`_dots()`** — The dots of the grid, row by row, except the one the pen stands in.
- **`_pen()`** — The felt-tip pen drawn upright, tip at the origin, then turned so that the nib points to the upper left: ink nib, white cone, cyan body, pink cap.
- **`svg(scale)`** — The icon as SVG text. `scale` < 1 shrinks the artwork inside the square (the maskable icon keeps it inside the safe zone).

### `raster.py`

From the SVG to the PNG files of the icons (rendered with Chromium, reduced with Pillow).

- **`render(svg_text, px)`** — Rasterises the SVG with Chromium and returns a Pillow image.
- **`write_icons()`** — Writes assets/icon.svg, icon-512.png, icon-192.png, icon-180.png and icon-512-maskable.png.

### `backdrop.py`

The line-art backdrops of the home screen (adult colouring-book look): a mandala for Néon, botanical fronds for Clair.

- **`n(x)`** — A short number for a path.
- **`mandala(cx, cy, r, t, seed)`** — One mandala: rings, twelve petals, twenty-four leaves and a ring of dots; some petals are coloured in.
- **`leaf(px, py, ang, size, side, fill, t)`** — A leaf at a point of a stem, with its midrib, optionally coloured in.
- **`frond(p, count, size, t, seed)`** — A curved stem p = (x0, y0, cx, cy, x1, y1) with leaves in pairs that get smaller towards the tip.
- **`svg(kind, t)`** — The picture of a backdrop as an SVG string (single quotes only, so it fits a CSS url()).
- **`url(s)`** — A CSS data URL of an SVG (only the characters that break a url() are escaped).
- **`write()`** — Writes src/css/theme/backdrop.css.

### `preview_colours.py`

Preview image: the rows of colour dots, picked from the app's own catalogue (vivid colours only: dark ones vanish on black).

- **`rgb(h)`** — 'RRGGBB' -> (r, g, b).
- **`hsl(h)`** — 'RRGGBB' -> (hue, saturation, lightness), each in 0..1.
- **`pick_rows()`** — Three rows of COLS dots [(number, 'RRGGBB', hue, saturation, lightness), ...], each row spread across the hue circle.

### `preview_dots.py`

Preview image: the glowing colour dots with their numbers and a few "in stock" count badges.

- **`font(name, size)`** — A Poppins font at `size` px (1x).
- **`centre(i, j, scale)`** — Centre (x, y) and radius, in supersampled px, of the dot at row i, column j.
- **`text_centered(d, xy, text, f, fill)`** — Draws `text` centred on xy (its bounding box, not its baseline).
- **`draw_halos(im, rows)`** — Blurred glow behind every dot; returns the new image.
- **`draw_dots(im, rows)`** — Crisp dots with their numbers and count badges, on top of the halos.

### `preview_text.py`

Preview image: title with a pink glow, captions, and the app icon at the left of the title.

- **`draw_title(im, title)`** — The title with a soft pink glow behind it; returns the new image.
- **`draw_captions(im)`** — The French and English taglines above and below the dots.
- **`draw_icon(im)`** — The app icon (rounded square, soft violet halo) at the left of the title.

### `preview.py`

Preview image: the whole picture (1200x630), written to assets/preview.png.

- **`build()`** — Draws the preview image on pure black ("Néon" theme) and returns it, reduced to 256 colours.
- **`write_preview()`** — Writes assets/preview.png.

### `screens_data.py`

The invented notebooks of the screenshots: a large collection (home, sets, marker, search, pages) and a small shopping list. Nothing here is real data.

- **`expand(nums)`** — The numbers of a set from its text (« 600-959 », « 001-010,013-166 », « BG902, BG903 »), in order.
- **`catalogue()`** — Every set of the catalogue that has numbers, as {set id: [numbers]}.
- **`stock(seed)`** — A lived-in stock: about one marker in twenty is out, two in three are in reserve (one to three spares).
- **`collection()`** — The large notebook: stock everywhere, two favourites, a note, three suppliers and the prices of marker 602 (the one the sheet shows).
- **`shopping()`** — The small notebook of the shopping list: three markers out, one to buy later, and two suppliers that sell different ones.

### `screens_page.py`

What every screenshot needs: the public site built and served on a local port, a phone-sized page that starts with a given notebook, and the PNG written with 256 colours.

- **`build_site()`** — Builds the public site into a temporary folder; returns (the folder of the site, the folder to remove afterwards).
- **`serve(folder)`** — Serves a folder on a free local port, in a thread; returns (the address, the server).
- **`open_page(browser, url, lang, notebook, theme, go)`** — A new page in its own profile: the notebook, the theme (neon or light) and the language are in place before the app starts.
- **`set_theme(page, theme)`** — Switches the theme of the open page (neon or light) without reloading it.
- **`save(page, path, colors)`** — Takes the screenshot, once the message of the last action is gone, and writes it as a PNG of 256 colours, or fewer for a big photo (the pictures of docs/img stay light).

### `screens_flows.py`

The simple screens of the screenshots (no calculation): what to click, then the picture. Selectors are attributes (data-act, data-r…), never a text, so the same code shoots both languages.


[← index.md](index.md) · [detail-2.md →](detail-2.md)
