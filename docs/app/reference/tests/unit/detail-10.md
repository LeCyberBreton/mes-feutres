# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `projects-solution.test.js` (continued)

- the picture goes just after the white page and the numbers are taken away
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

- the bar has Accueil, Feutres, Courses and Menu, in that order, and no Scanner
- only Courses shows a number: the markers to buy
- every button of the bar has a handler, and the choices of Accueil too
- the bar is a labelled navigation
- in English the bar speaks English

### `film-video.test.js`

Unit tests of the video of a page: the order of the colouring, the frame around the page, the spot shown up close and the MP4 file.

- every pixel is coloured once, and all of them by the last frame
- the markers come one after the other, without the paper nor a marker that colours nothing
- a page of paper only has no marker and does not fail
- the page fits between the sentence and the markers, whatever its shape
- the close-up goes where the numbers are the most, also when they are written small
- the MP4 file is made of whole boxes and points at its first frame

### `ui-awake.test.js`

The screen kept on: one lock while a sheet asks for it, let go afterwards, asked again after a refusal.

- one lock for several sheets, let go when none asks for it any more
- a sheet closed while the lock was on its way does not keep the screen on
- a refusal is known, and the next touch asks again
- the lock dropped when the app leaves the screen is taken again when it comes back
- a page to colour keeps the screen on, a project read from a chart does not

### `ui-home-tabs.test.js`

The title of the home screen and the switch between Accueil and Feutres.

- the title is the mark, then « Mes » and « feutres » as two words
- the app opens on Accueil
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


[← detail-9.md](detail-9.md) · [detail-11.md →](detail-11.md)
