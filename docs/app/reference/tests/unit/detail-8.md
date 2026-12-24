# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `mystery-tone.test.js`

Tone of the lines: the frame, outlines and digits change colour in the SVG and the PDF of a finished page, without moving a byte of the PDF, and the legend stays black.

- a new page is black, with its outline group marked and a fixed-width colour in the PDF
- the SVG takes the tone for its lines and digits, the legend stays black, and the tone can change again
- a colour that is not one leaves the SVG and the PDF as they are
- the PDF changes tone in a copy of the same length, so its offsets still hold, and back to black
- a two-page PDF (legend on page 2) changes tone on both pages, the legend still black
- a PDF from before 2.35 (black written as « 0 G 0 g ») cannot change tone

### `mystery-trace.test.js`

Tracing tests: every shared border once, nothing on the frame, pinned ends, Taubin.

- a vertical split gives one open chain from frame to frame
- a T junction gives three chains that meet at the junction vertex
- an island gives one closed loop of 12 vertices
- on random maps every edge is walked exactly once and none lies on the frame
- Taubin keeps the ends fixed, keeps a loop size, flattens a zig-zag

### `mystery-warp.test.js`

Straightening a photo: homography, warp, automatic corners.

- homography: the rectangle corners go to the four given corners
- size: longest opposite sides, capped
- warp: the corners of the whole photo give the photo back
- auto corners on a plain wall, then the warp gives a straight red | blue picture
- auto corners: none when the picture fills the photo
- auto corners: none when the blob runs along three edges (a shelf, not a picture)

### `mystery-white.test.js`

Numbers of the white zones: written apart, hidden and shown again in the SVG and the PDF without moving a byte of the PDF.

- the paper and white markers are white, pale colours are not
- the SVG hides and shows the white numbers; the solution still drops every line
- the PDF hides and shows them at the same length, in any tone
- a page without white zones has no such group and stays as it is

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
- gel or acrylic alone becomes both: at the start, and once for the settings kept before 2.46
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


[← detail-7.md](detail-7.md) · [detail-9.md →](detail-9.md)
