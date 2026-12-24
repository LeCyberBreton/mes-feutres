# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `projects-solution.test.js` (continued)

- the bare solution loses the frame, the outlines, the zone numbers and the legend numbers, and keeps the picture and the names
- the numbers of the zones come back on the solution, black on light colours and white on dark ones
- black or white, a number has a contrast of 4.5 or more on every grey

### `projects-warp-lock.test.js`

Straightening with A4 proportions: the zone fitted, a corner slid along the diagonal, the zone moved.

- the modes give the proportions of an A4 sheet, or nothing for free corners
- the whole photo gives the largest A4 zone, centred
- corners at an angle give the zone inside the box around them
- a corner dragged slides along the diagonal: the opposite corner stays, the proportions are kept
- a corner cannot take the zone out of the photo, nor make it tiny or turn it over
- a drag inside moves the whole zone, which stays inside the photo
- choosing a mode fits the corners of the sheet; free corners are left as they are

### `ui-bottombar.test.js`

The bottom bar of the home screen: its four buttons and the handlers behind them.

- the bar has Projets, Collection, À racheter and Menu, in that order, and no Scanner
- each section shows its number: projects, sets, markers to buy
- every button of the bar has a handler, and the button of Projets too
- the bar is a labelled navigation
- in English the bar speaks English

### `ui-home-tabs.test.js`

The title of the home screen and the switch between the collection and the projects.

- the title is the mark, then « Mes » and « feutres » as two words
- the app opens on the projects
- the sections have a handler, and a search always shows the collection
- in English the title speaks English
- the counters keep their three buttons

### `ui-install.test.js`

Installing on a phone: which browser it is, when the invitation shows, and the steps that go with it.

- the device and its browser are told apart
- a phone in the browser is invited to install; a computer, the installed app and a file are not
- « Non merci » is remembered on the device
- without a request from the browser the steps are shown; with one, a single button that is used once
- an in-app browser is sent to Safari or Chrome, and a computer gets the address and both lists of steps
- only an iPhone with data already entered is told to back it up first

### `ui-size.test.js`

Reading in comfort: a number is readable on every colour of the catalogue, and the display « Grand » is kept.

- the number of every marker of the catalogue has a contrast of at least 4.5 with its colour
- the display is Normal until « Grand » is chosen, and anything unknown is Normal
- a message leaves the time to read it, and more when it can be undone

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

[← detail-9.md](detail-9.md) · [detail-11.md →](detail-11.md)
