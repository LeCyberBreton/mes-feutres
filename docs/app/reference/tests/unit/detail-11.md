# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `sw-worker.test.js`

The service worker template: it removes its own old caches only, and never keeps an address a host may redirect.

- a new version drops its old caches and leaves those of other applications
- a network that never answers does not block the app: the copy opens, and the next requests hardly wait
- without a network the copy opens; without a copy the answer is an error
- a network that answers gives the latest version, and a slow one is awaited when there is no copy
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


[← detail-10.md](detail-10.md)
