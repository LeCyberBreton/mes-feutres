# tools / artwork

[Reference](../../index.md) › [tools](../index.md) › [artwork](index.md)

### `screens_flows.py` (continued)

- **`scroll_to(page, selector, block)`** — Scrolls the open sheet (or the page) so that an element is at its top or at its bottom.
- **`collection(page)`** — Shows the Collection side of the home screen (the app opens on Projects).
- **`home(page, path)`** — The home screen: counters, search, the first sets.
- **`open_set(page)`** — Opens the sheet of the first product (GuangNa) on its set of 360.
- **`set_sheet(page, path)`** — A set: the dots, with the stock, favourite and shopping marks on them.
- **`marker(page, path)`** — One marker: stock, then the card « Où l'acheter » with three suppliers (the third does not sell it).
- **`find(page, path)`** — « Trouver par couleur »: a light blue typed as a code, the closest markers of the collection.
- **`cart(page, path)`** — The shopping list, read as « Le moins cher »: two suppliers, shipping, the total.
- **`photo(page, path)`** — Projets, the picture button: the photo of the guitar, and the two things the app can make of it.

### `screens_a4.py`

The screens that need the photo reader: a project made from a scanned palette, then the A4 page made from a photo and its solution.

- **`palette_picture(folder)`** — A screenshot of a printed palette (twelve round swatches on white), drawn here; returns its path.
- **`coloring_picture(folder)`** — A coloring page drawn here, as a photo of the whole coloring: each colour of the palette fills one area, a large one and a small one in turn.
- **`project(page, path)`** — A project made from a scanned palette: acrylic for the large areas, gel for the small ones, sizes read on the photo of the whole coloring.
- **`make_page(page)`** — Projets, « Ma photo mystère »: gel and acrylic (ticked from the start), by size, the photo; waits for the page (it can take a minute).
- **`a4_and_solution(page, paths)`** — The A4 page by size (light theme), then its solution behind the sum (neon theme): paths = (the page, the solution).

### `screens_warp.py`

The screen of the straightening in « A4 portrait »: the photo of the README examples, the zone with the proportions of an A4 sheet.

- **`warp(page, path)`** — Projets, « Ma photo mystère », the photo, « Redresser la photo », then « A4 portrait » and the zone moved down a little.

### `screens.py`

The screenshots of docs/img (README, install screen of the public site): the site is built, served, and every screen is shot in each language with invented data.

- **`shoot_language(browser, url, lang, only)`** — Shoots the screens of one language into docs/img/<lang>/ (only: the names asked for, or None for all).
- **`run(langs, only)`** — Builds the site, serves it and shoots every screen in the languages given (only: the screens to redo, such as {'cart'}).


[← detail-1.md](detail-1.md)
