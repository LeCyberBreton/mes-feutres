# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `ui-home-tabs.test.js` (continued)

- the app opens on the projects
- the sections have a handler, and a search always shows the collection
- in English the title speaks English
- the counters keep their three buttons

### `ui-install.test.js`

Installing on a phone: which browser it is, when the invitation shows, and the steps that go with it.

- the device and its browser are told apart
- a phone in the browser is invited to install; a computer, the installed app, a file and the artifact are not
- « Non merci » is remembered on the device
- without a request from the browser the steps are shown; with one, a single button that is used once
- an in-app browser is sent to Safari or Chrome, and a computer gets the address and both lists of steps
- only an iPhone with data already entered is told to back it up first

### `ui-update.test.js`

The « new version available » banner: when it is offered, only once, and what its two buttons do.

- the page knows the build it was made with, and says nothing when it has none
- a service worker of another build makes the banner appear, with its two buttons
- the same build, an empty message or a page without a build do not bother anyone
- the banner is shown once per visit, even if the worker speaks again
- « Plus tard » takes the banner off, « Recharger » reloads the page
- the app looks for a new version each time it comes back to the screen, never while hidden
- a failing update check is ignored

### `sw-worker.test.js`

The service worker template: it removes its own old caches only, and never keeps an address a host may redirect.

- a new version drops its old caches and leaves those of other applications
- the page is kept under the folder address, not under index.html

### `util.test.js`

Generic helpers: HTML escaping, object guards, text folding, plurals, numbers, ids, URLs and dates.

- esc escapes the five HTML characters and tolerates null
- clone makes an independent deep copy
- isObj is true for plain objects only
- unsafeKey blocks the names that reach the prototype
- fold removes accents and case, for searching
- plural follows French (0 and 1 are singular) and English (only 1) rules
- r2 rounds to two decimals; fmtNum formats with the language of the page
- rid gives distinct ids starting with u
- hostOf returns the host without www, or the text itself when it is not a URL
- stamp is today as YYYY-MM-DD, where the person is


[← detail-9.md](detail-9.md)
