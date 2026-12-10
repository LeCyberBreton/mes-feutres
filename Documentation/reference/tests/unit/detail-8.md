# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `mystery-warp.test.js` (continued)


### `mystery-zones.test.js`

Zone clean-up tests: merging, number spots, thin parts, palette compaction.

- a speck is absorbed by its surroundings; big zones stay
- a number spot exists for a 6 mm zone and not for a 2 mm one
- thin tails are cut, wide shapes keep their outline
- compaction renumbers the labels that are still used

### `projects-a4-busy.test.js`

« Ma photo mystère »: the calculation step names what each stage does; the levels of detail.

- every stage of the calculation has a short name, shown under « étape n sur 10 »
- the levels of detail: no more « Rapide », « Ultra » after « Précis », each with its tip

### `projects-a4-prefs.test.js`

The A4 page on this device: its last settings come back checked one by one, its tone too, and the previous result is described in a few words.

- valid settings come back as they were, unknown or out-of-range ones are left out
- ranges come back only when this collection has them
- an unknown tone falls back to medium beige; a colour of the tones gives its key back
- a result kept aside is told by its fineness, colours and zones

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

### `projects-done.test.js`

Numbers already coloured: a key that survives removed and re-read colours, the order of the rows, the progress bar, and « À la table » in the order of the boxes.

- a colour is known by its number on a page, else by its place on the photo
- the colours still to colour come first, in their order, then the ones done
- the progress counts the colours done and offers to finish only when all are done
- « À la table » lists the markers in the order of the boxes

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

[← detail-7.md](detail-7.md) · [detail-9.md →](detail-9.md)
