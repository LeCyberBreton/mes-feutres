# js / boot

[Reference](../../index.md) › [js](../index.md) › [boot](index.md)

### `sw.js`

Registers the service worker (offline use) in the web and installed builds.

- **`registerSW()`** — Registers the service worker (offline use) in the web and installed builds.
- **`keepEnglish()`** — Asks the service worker to keep the English translations for offline use, on a device that reads the app in English (the public site serves them as a file, en.js, that French readers never download).

### `deeplink.js`

Opens the page requested by ?go= (shortcuts of the installed app).

- **`deepLink()`** — Opens the page requested by ?go= (the shortcuts of the installed app): cart, out, res, fav, find, search, tour, pro (the Projets page).

### `start.js`

boot(): theme, first render, then the data of this device. Called last.

- **`boot()`** — Applies the theme and the display, draws the first screen, then loads the data of this device.


[← index.md](index.md)
