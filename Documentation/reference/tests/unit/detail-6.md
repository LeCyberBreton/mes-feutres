# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `mystery-out.test.js` (continued)

- mysFmt writes short decimals from hundredths
- path data reads back to the rounded input, with no drift along the path
- digit font: ten digits, strokes inside the 6 x 10 box, definitions for <use>
- XML escaping and PDF text escaping
- layout: the legend goes where it leaves the largest picture, never over it

### `mystery-run.test.js`

End-to-end tests: size, exact frame, digit clearance, SVG/PDF validity, async path.

- result: every zone numbered, palette consistent, SVG far below 300 KB
- frame: exact rectangle, chain ends on the frame are exact, no curve leaves it
- digit clearance: no line enters a number box (plus 0.1 mm)
- SVG is well formed and contains one <use> per digit
- PDF: header, objects at their xref offsets, stream length, trailer
- same input, same output; empty collection is refused

### `mystery-smooth.test.js`

Border noise: the vote filter on labels and the Gaussian smoothing of chains.

- vote: a rippled straight border becomes straight, a large shape stays, r < 1 changes nothing
- gauss: ends stay, a straight chain stays straight, a noisy one gets calmer
- gauss: a small loop keeps most of its size (sigma capped at a twelfth of its length)
- the whole run: shorter borders, every zone numbered, the page still valid

### `mystery-style.test.js`

Repository rules for src/js/mystery: size, header, JSDoc, naming, index.json, offline.

- every file has at most 100 lines and 100 columns
- SPDX header and @file comment come first
- only functions at top level, all prefixed mys, all documented, names unique
- index.json lists every file and folder of its directory, and nothing else
- no network access and no inline styles in the sources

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

### `mystery-zones.test.js`

Zone clean-up tests: merging, number spots, thin parts, palette compaction.

- a speck is absorbed by its surroundings; big zones stay
- a number spot exists for a 6 mm zone and not for a 2 mm one
- thin tails are cut, wide shapes keep their outline
- compaction renumbers the labels that are still used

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


[← detail-5.md](detail-5.md) · [detail-7.md →](detail-7.md)
