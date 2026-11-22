# js / ui / update

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [update](index.md)

### `banner.js`

The « Nouvelle version disponible » banner (web and installed builds only).

- **`updEl`** — The banner on screen, or null while it has not been shown (or after « Plus tard »).
- **`updSeen`** — True once the banner was shown in this session: it is shown at most once.
- **`showUpdate()`** — Shows the banner « Nouvelle version disponible » with its « Recharger » and « Plus tard » buttons.
- **`hideUpdate()`** — Takes the banner off the screen (it does not come back before the next visit).

### `watch.js`

Watching the service worker: a new version has taken over while the page is still the old one.

- **`pageBuild()`** → `string` — The build number this page was made with (the tag meta « build »), or an empty text in a page that has none.
- **`listenForUpdate()`** — Offers a reload when the service worker that takes over carries another build than this page: the worker tells the build it was made with each time it becomes active.
- **`recheckOnReturn(reg)`** — Looks for a new version each time the app comes back to the screen (an installed app can stay open for days).
  - `reg` `ServiceWorkerRegistration` — the registration of the service worker

### `actions.js`

Handlers of the « new version » banner (web and installed builds only).

- **`ACT.updgo()`** — « Recharger »: loads the new version.
- **`ACT.updno()`** — « Plus tard »: hides the banner.


[← index.md](index.md)
