# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `mystery-lines.test.js` (continued)

- the frets become white "paper" zones without a number, the cells between keep theirs
- extent filter: a long line stays, a compact speck goes
- corners: a square is cut at its four corners, a circle is not cut

### `mystery-out.test.js`

Output tests: number formatting, relative path data, digit font, XML escaping.

- mysFmt writes short decimals from hundredths
- path data reads back to the rounded input, with no drift along the path
- digit font: ten digits, strokes inside the 6 x 10 box, definitions for <use>
- XML escaping and PDF text escaping
- layout: the legend goes where it leaves the largest picture, never over it

### `mystery-reuse.test.js`

Keeping the lines and the smoothing for the next calculation gives the same page as computing them again, and the key changes with everything they depend on.

- another number of colours or fewer markers: same page with the kept lines and smoothing
- the key changes with the photo, the finesse, the orientation and the smoothing options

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

### `mystery-same.test.js`

The faster grid filters give exactly the values of their plain versions (tests/unit/mystery/plain*.js).

- the blur by blocks gives the plain blur, bit for bit, at any size
- with a mask, the needed pixels are the plain blur and the blocks without any are skipped
- the photo without texture is kept as it is by mysDetex
- the fill from the nearest known pixel gives the plain one
- the box filter and the minimum and maximum filters give the plain ones, bit for bit
- the smoothing by bands gives the whole smoothing, and a too narrow overlap does not
- helpers only with four processors or more, and bands only for big grids

### `mystery-same-grid.test.js`

2.39: the bilateral pass with its weight table and the distance transform by blocks of columns give exactly the values of their plain versions (tests/unit/mystery/plain-grid.js).

- the bilateral pass gives the plain one, bit for bit, at every spacing and size
- the distance transform by blocks gives the plain one, bit for bit

### `mystery-rezone.test.js`

2.39: after a merge pass, mysRezone gives the zones of mysFlood, mysDistPatch the map of mysDist, and the incremental merge ends in the same state as the plain loop.

- the zones after a pass are those of mysFlood, numbered the same way
- the patched distance map is mysDist, or the patch says it could not prove it
- a lone speck in a stripe is patched, and the patch matches mysDist
- the incremental merge ends in the state of the plain loop, on every preset

### `mystery-size.test.js`

Size mode of the A4 page: a marker of one group for the small zones, another for the large ones.

- without a threshold nothing changes: no preview and every marker is a free choice
- size mode gives a preview, keeps every zone numbered and the palette within its limit
- a very high threshold makes every zone small, a very low one makes every zone large
- a threshold in the middle uses both groups, and a small zone never carries a large-zone marker
- the threshold can change without computing the page again
- with the mystery cut a cell takes the size of its whole shape, not of the cell

### `mystery-style.test.js`

Repository rules for src/js/mystery: size, header, JSDoc, naming, index.json, offline.

- every file has at most 100 lines and 100 columns
- SPDX header and @file comment come first
- only functions at top level, all prefixed mys, all documented, names unique
- index.json lists every file and folder of its directory, and nothing else
- no network access and no inline styles in the sources


[← detail-6.md](detail-6.md) · [detail-8.md →](detail-8.md)
