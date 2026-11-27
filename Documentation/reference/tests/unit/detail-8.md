# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `projects-group.test.js` (continued)

- without any marker that has a colour there is no kind, and nothing restricts the proposals
- the proposals of a project are all of its kind: the colour of an alcohol marker gets an acrylic one in an acrylic project
- the exact marker of another kind is not proposed, but is when the project is on that kind
- a marker picked by hand in another kind is left out while the project is on a kind, and comes back with it
- what is épuisé in the kind shows as the missing ideal one, never a marker of another kind

### `projects-gammes.test.js`

The types of set, the ranges a project combines, and the glitter option: glitter is never proposed by itself.

- the glitter set of the catalogue is typed, the others are standard, and the person can change a type
- the person can add types of their own, which a deleted type no longer offers
- nearest() can keep or leave out a type, and takes several kinds
- a project combines the kinds it lists; without a list it keeps its single kind
- the proposals come from every kind of the project, and never from a glitter set by themselves
- with the glitter option on, glitter markers are offered to swap in; a swap you chose is kept whatever the ranges
- a new project starts with the ranges and the glitter option of the latest one
- the A4 page uses the chosen kinds without the glitter set, and only what you have when asked
- a backup keeps the types and the suppliers, and the merge counts them

### `projects-mode.test.js`

Reading modes of a project (automatic, none, white by hand, exact): which colour each one keeps, and reading again.

- a project without a mode was read with the automatic white balance; bad values count as automatic
- each mode keeps its own colour: corrected, as photographed, white by hand, exact
- the picture can be read again only while it is in memory and belongs to the project
- the first reading of a screenshot is exact, of a photograph is not, of a blank page finds nothing
- reading again keeps the places and changes the colours with the mode; hand-picked markers keep their key
- without the picture, reading again returns the colours as they are
- the paper is told from a colour: by the corrected white in a photo, by the page colour on a screenshot

### `projects-page.test.js`

A project made from a « Page A4 à colorier »: its numbered palette, its « Lecture des couleurs » card, and how files reach a phone.

- the colours of a page keep their number, also with the "#rrggbb" written by version 2.14 and earlier
- a removed colour does not renumber the others
- the « Lecture des couleurs » card of a page shows its numbered palette, never the photo controls
- only an iPhone or an iPad puts the share sheet before the download

### `projects-rows.test.js`

The rows of a project: the marker to use for each colour, the one it replaces, and how sure the choice is.

- each colour gets the nearest marker you still have, with its second choice
- two markers that differ and are almost as close are a hesitation, except for an exact colour read with a finer scale
- when the ideal marker is épuisé the next one is used and the ideal one is shown as missing
- a marker chosen by hand is kept and never questioned
- two colours of the page do not claim the same marker when a close one is free
- nothing in stock gives a row without a marker; a bad colour is skipped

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

[← detail-7.md](detail-7.md) · [detail-9.md →](detail-9.md)
