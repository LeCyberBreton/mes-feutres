# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `build_site.py`

The site under test: the public build, made once per run into a temporary folder, and the notebook the app starts with.

- **`site()`** — The folder of the public site, built on the first call into a temporary folder that is removed at exit.
- **`notebook(parts)`** — A notebook as the app stores it (stock s, colours c, sets e, ...), the welcome and the tour already seen.

### `server.py`

A small web server for the end-to-end tests: serves a folder on a free local port, in a thread.

- **`Server`** — Serves a folder; `url` is the address to open.
- **`Server.__init__(folder)`** — Starts serving `folder`.
- **`Server.stop()`** — Stops serving.

### `helpers.py`

Shared by the end-to-end tests: a test case that drives the app in Chromium (Playwright); the site is built by build_site.py, served by server.py.

- **`AppCase`** — A test that drives the app in a browser; every test opens its own page with open_page(). Skipped when Playwright or Chromium is missing.
- **`AppCase.setUpClass()`** — Starts the server and the browser.
- **`AppCase.tearDownClass()`** — Stops the browser and the server.
- **`AppCase.setUp()`** — No page open, no error seen.
- **`AppCase.tearDown()`** — Closes the pages; a test fails when the app wrote an error or a warning in the console.
- **`AppCase.open_page(locale, nb, theme, size, wait)`** — Opens the app in a new browser profile holding the notebook `nb` (an empty one by default); returns the page.

### `fixtures.py`

Pictures drawn for the tests: a screenshot of a palette and its photograph (warm light, shadow, noise). Nothing here comes from a real person.

- **`_rgb(hex6)`** — (r, g, b) of "RRGGBB".
- **`palette(background, colours)`** — A page of round swatches, four to a row, drawn smooth (twice as large, then reduced).
- **`digital_page(path, colours)`** — A screenshot: white page, exact colours. Written to `path` (PNG).
- **`photo_page(path)`** — The same page photographed: cream paper, a warm lamp, a shadow on one side, a little noise. Written to `path` (PNG).

### `test_boot.py`

Rule: the app starts without a single error in the console, in both languages and both themes, and serves what it needs to be installed.

- Collection, Scanner, Courses, Menu; and not one element carries a style attribute.
- The language follows the browser.
- The theme chosen on this device colours the page.
- The manifest, its icons and the service worker answer, and the icons are the ones of the manifest.
- The banner « Nouvelle version » depends on it.

### `test_collection.py`

Rule: counting markers, running out of one and finding it on the shopping list works, and survives a reload.

- + adds a spare in reserve; « Je ne l’ai plus » moves it to épuisé and to the shopping list; a reload keeps it all.
- Courses and the tile « À racheter » open the same list.
- Number of sets, épuisés and réserve stay side by side from the narrowest phone to a tablet; the full label comes when there is room.
- Typing a number in the search box lists the sets that hold it.

### `test_backup.py`

Rule: a backup saved from one notebook restores the same stock into another one.

- Download the file from the first notebook, give it to the second one, confirm: same counters.
- Pasting nonsense shows a message and changes nothing.

### `test_projects.py`

Rule: a page scanned from the bottom bar is read the right way (exact for a screenshot, white balance for a photo), and the reading can be changed and undone.

- The first reading depends on the picture; a screenshot gives its colours exactly.
- Photo, then Capture d’écran: the line changes; « Annuler » brings the first reading back.
- « Aucune » reads the colours as photographed; « Manuelle » waits for a tap on something white.
- The row says the second marker is almost as close; « Comparer » shows both; choosing one keeps it.

### `test_update.py`

Rule: when a new version of the app is published, the page that is open says so once, and offers to reload.

- The banner has its text and two buttons; « Plus tard » takes it away.
- A second new version, after « Plus tard », does not bring it back.
- « Recharger » navigates to the same address.


[← index.md](index.md)
