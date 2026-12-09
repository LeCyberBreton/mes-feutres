# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `projects-rows.test.js`

The rows of a project: the marker to use for each colour, the one it replaces, and how sure the choice is.

- each colour gets the nearest marker you still have, with its second choice
- two markers that differ and are almost as close are a hesitation, except for an exact colour read with a finer scale
- when the ideal marker is épuisé the next one is used and the ideal one is shown as missing
- a marker chosen by hand is kept and never questioned
- two colours of the page do not claim the same marker when a close one is free
- nothing in stock gives a row without a marker; a bad colour is skipped

### `projects-share.test.js`

« Partager en image »: the file name of the picture and its lines (number, colour, marker, set).

- the file name keeps letters and digits of the project, without accents
- a line tells the number, the marker and its set; a page project has no colour read

### `projects-size.test.js`

The mode « Par taille » of a project made from a photo: zone sizes read on a photo of the whole page, the size class of each colour, and the ranges each class proposes.

- the size of the areas of each colour is read on a photo of the whole page, in mm² of an A4 page
- the typical size follows the area that holds the middle of the surface, not the dust
- the size class of a colour: the person\'s choice first, then the measured area at the threshold
- the ranges of the small and large areas: the choice when valid, else gel for the small ones
- in the mode « Par taille » each colour is proposed a marker of the range of its size only
- a page made by the app has no size mode: its markers were chosen with its zones
- measuring a photo writes the area of each colour into the project and clears the size choices

### `projects-solution.test.js`

The solution of a page: the painted label map, its place on the page, and the small sum that guards it.

- the solution paints each pixel with the colour of its legend row, and paper where a label has no row
- the picture goes just after the white page and the numbers are taken away
- the bare solution loses the frame, the outlines, the zone numbers and the legend numbers, and keeps the picture and the names
- the sum uses two numbers from 2 to 9, and only the right total opens the solution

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

[← detail-8.md](detail-8.md) · [detail-10.md →](detail-10.md)
