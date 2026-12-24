# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `build_site.py`

The site under test: the public build, made once per run into a temporary folder, and the notebook the app starts with.

- **`site()`** — The folder of the public site, built on the first call into a temporary folder that is removed at exit.
- **`notebook(parts)`** — A notebook as the app stores it (stock s, colours c, sets e, ...), the welcome and the tour already seen.

### `server.py`

A small web server for the end-to-end tests: serves a folder on a free local port, in a thread, with the headers of its _headers file.

- **`site_headers(folder)`** — [(name, value)] of the _headers file of the folder (one rule for every address), or nothing.
- **`Handler`** — Serves files quietly, with the headers the real host adds.
- **`Handler.do_GET()`** — Answers, unless the network is mute: the browser then waits, as behind a VPN with no network.
- **`Handler.log_message(args)`** — Nothing in the console.
- **`Handler.end_headers()`** — Adds the headers of the site to every answer.
- **`Server`** — Serves a folder; `url` is the address to open.
- **`Server.__init__(folder)`** — Starts serving `folder`.
- **`Server.stop()`** — Stops serving.

### `strict.py`

Lets the tests look into a page that has the strict security policy of the real site, without loosening that policy.

- **`wait_for(page, expression, arg, timeout, polling)`** — page.wait_for_function() without eval() in the page, which the policy forbids: asks again until the answer is true.
- **`adapt(page)`** — Replaces page.wait_for_function() by wait_for().

### `helpers.py`

Shared by the end-to-end tests: a test case that drives the app in Chromium (Playwright); the site is built by build_site.py, served by server.py.

- **`AppCase`** — A test that drives the app in a browser; every test opens its own page with open_page(). Skipped when Playwright or Chromium is missing.
- **`AppCase.setUpClass()`** — Starts the server and the browser.
- **`AppCase.tearDownClass()`** — Stops the browser and the server.
- **`AppCase.setUp()`** — No page open, no error seen.
- **`AppCase.tearDown()`** — Closes the pages; a test fails when the app wrote an error or a warning in the console.
- **`AppCase.open_page(locale, nb, theme, size, wait, section)`** — Opens the app in a new browser profile holding the notebook `nb` (an empty one by default); returns the page. The app opens on Projets; `section` « col » then shows Collection (where most tests start), None keeps Projets.
- **`AppCase.scan(page, path)`** — Opens Projets, taps the picture button, gives the picture, chooses « Trouver les feutres », waits for the colours; returns how they were read (the line of the card « Lecture des couleurs »).

### `calibrate_case.py`

Shared by the tests of « Mesurer ma gamme »: a set of your own, the photo of strokes and the colours the notebook holds.

- **`close(a, b, tolerance)`** — True when two "RRGGBB" colours differ by at most `tolerance` on every channel.
- **`CalibrateCase`** — A test case that can reach the first screen of « Mesurer ma gamme », give it a photo and read what was saved.
- **`CalibrateCase.start(nb, more)`** — Opens the app on a notebook with the set « Mes 12 » and goes to the first screen of « Mesurer ma gamme ».
- **`CalibrateCase.photograph(page, wait, kw)`** — Gives the photo of the strokes (see fixtures.strokes_page) and waits for `wait`.
- **`CalibrateCase.colours(page)`** — The colours of their own that the notebook holds, by marker (an emptied one is a colour given back).

### `fixtures.py`

Pictures drawn for the tests: a screenshot of a palette and its photograph (warm light, shadow, noise). Nothing here comes from a real person.

- **`_rgb(hex6)`** — (r, g, b) of "RRGGBB".
- **`_on_paper(hex6, paper)`** — The colour an ink looks like on that paper: its reflectance times the paper's, in linear light.
- **`palette(background, colours)`** — A page of round swatches, four to a row, drawn smooth (twice as large, then reduced).
- **`digital_page(path, colours)`** — A screenshot: white page, exact colours. Written to `path` (PNG).
- **`photo_page(path)`** — The same page photographed: cream paper, a warm lamp, a shadow on one side, a little noise. Written to `path` (PNG).
- **`strokes_page(path, colours, skip)`** — Strokes of felt-tip on white paper, one under the other, photographed: a warm lamp, a shadow on one side, a little noise. A stroke whose index is in `skip` is left out (a marker that was forgotten). Written to `path` (PNG).

### `portrait.py`

A drawn portrait (nobody real) for the tests of the « Visages » mode; the same head as tests/unit/mystery/portrait.js.

- **`portrait(path, size)`** — The portrait before a light blue wall, written to `path` (PNG).

### `test_boot.py`

Rule: the app starts without a single error in the console, in both languages and both themes, and serves what it needs to be installed.

- Projets, Collection, À racheter, Menu (numbers aside); and not one element carries a style attribute.
- The language follows the browser.
- Since 2.10 a device with no choice starts in the light theme.
- The theme chosen on this device colours the page.
- The manifest, its icons and the service worker answer, and the icons are the ones of the manifest.
- The banner « Nouvelle version » depends on it.

### `test_buy.py`

Rule: « Quoi acheter » proposes only the sets you do not own; a set goes on the shopping list and comes home with « Acheté ».

- Two colours have no marker close enough: the sheet proposes the removed set that has both.
- « Ajouter à la liste de courses », then the group « Coffrets à acheter », then « Acheté » puts it back.
- The link given in the shopping list is shown as a chip with the name of the site.
- A green nothing in the catalogue is close to, and no removed set: the sheet says what to do, not a blank.
- A colour you own exactly: nothing to buy, no card.

### `test_gloss_catalog.py`

Rule: the GuangNa High Gloss 1 mm gel pens are in the catalogue as ten packs of twelve, with the colours read on the swatch charts.

- Ten packs of twelve; the first one has all its colours, G36 of the second has a number but none.

[← index.md](index.md) · [detail-2.md →](detail-2.md)
