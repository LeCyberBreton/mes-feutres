# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `projects-buy.test.js`

« Quoi acheter » : the colours of a project that nothing you own covers, and the sets of the catalogue that would.

- a colour counts as covered when a marker you own is « proche » of it on a photo, « très proche » on an exact colour
- a marker picked by hand always counts as covering the colour
- the set to buy is the one of your catalogue that covers the open colours, with the marker for each
- only the sets of the kind of the project are proposed: nothing to buy when the project is on another kind
- a colour that no set of the catalogue is close to is left without an answer
- with several sets to choose from, the ones that cover the most open colours come first, each colour once

### `projects-confidence.test.js`

How sure a proposal is: second choice, hesitation between two markers that differ, and the words for the distance.

- the second choice is the next marker you still have; with nothing else the proposal is sure
- two markers that differ and are nearly as close to the colour are a hesitation
- a second marker clearly farther away is not a hesitation
- two markers that nobody tells apart are interchangeable: no need to choose
- an exact colour is held to a finer scale than a photographed one
- the same marker is never its own second choice, and a nearer one is not a second choice
- the words for a distance: generous for a photo, the usual scale for an exact colour

### `projects-group.test.js`

The kind of markers of a project: which one it starts with, and that its proposals never mix two kinds.

- a new project starts with the kind of the latest project, else with the kind of which you have the most
- a project keeps its kind while you have markers of it; otherwise its first hand pick, then the biggest kind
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

[← detail-6.md](detail-6.md) · [detail-8.md →](detail-8.md)
